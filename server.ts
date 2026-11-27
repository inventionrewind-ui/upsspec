import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { UPS_MODELS } from './src/data/upsModels.ts';
import { isDatabaseConfigured } from './src/db/index.ts';
import {
  getUpsModelBySlugFromDb,
  listUpsModelsFromDb,
  saveQuoteInquiryToDb,
} from './src/db/repository.ts';
import { generateSitemapXml, SITE_ORIGIN } from './src/utils/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface StoredInquiry {
  referenceId: string;
  receivedAt: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  quantity: number;
  timeline: string;
  models: string[];
  notes?: string;
}

const memoryInquiryLog: StoredInquiry[] = [];

async function startServer() {
  const app = express();
  app.use(express.json());

  // Dynamic XML Sitemap backed by PostgreSQL when DATABASE_URL is configured
  app.get('/sitemap.xml', async (req, res) => {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const host = req.get('host');
    const origin =
      process.env.APP_URL ||
      (host ? `${protocol}://${host}` : SITE_ORIGIN);

    try {
      const dbModels = isDatabaseConfigured() ? await listUpsModelsFromDb() : null;
      const models = dbModels && dbModels.length > 0 ? dbModels : UPS_MODELS;
      const xml = generateSitemapXml(origin, models);
      res.header('Content-Type', 'application/xml; charset=utf-8');
      res.send(xml);
    } catch (error) {
      console.error('Sitemap DB fallback triggered:', error);
      const xml = generateSitemapXml(origin, UPS_MODELS);
      res.header('Content-Type', 'application/xml; charset=utf-8');
      res.send(xml);
    }
  });

  // Robots.txt pointing to sitemap.xml
  app.get('/robots.txt', (req, res) => {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
    const host = req.get('host');
    const origin =
      process.env.APP_URL ||
      (host ? `${protocol}://${host}` : SITE_ORIGIN);
    res.header('Content-Type', 'text/plain; charset=utf-8');
    res.send(`User-agent: *\nAllow: /\nSitemap: ${origin.replace(/\/+$/, '')}/sitemap.xml\n`);
  });

  // API: Catalog endpoints backed by Neon PostgreSQL (with bundled fallback if DB env not yet set)
  app.get('/api/ups', async (_req, res) => {
    try {
      if (isDatabaseConfigured()) {
        const dbModels = await listUpsModelsFromDb();
        if (dbModels && dbModels.length > 0) {
          res.json({ count: dbModels.length, models: dbModels });
          return;
        }
      }
      res.json({ count: UPS_MODELS.length, models: UPS_MODELS });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to query UPS catalog.';
      res.status(500).json({ error: message });
    }
  });

  app.get('/api/ups/:slug', async (req, res) => {
    const slug = String(req.params.slug || '').trim();
    if (!slug) {
      res.status(400).json({ error: 'Invalid model slug.' });
      return;
    }

    try {
      if (isDatabaseConfigured()) {
        const dbModel = await getUpsModelBySlugFromDb(slug);
        if (dbModel === null) {
          res.status(404).json({ error: 'UPS model not found' });
          return;
        }
        if (dbModel) {
          res.json(dbModel);
          return;
        }
      }

      const fallbackModel = UPS_MODELS.find((m) => m.slug === slug);
      if (!fallbackModel) {
        res.status(404).json({ error: 'UPS model not found' });
        return;
      }
      res.json(fallbackModel);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to query UPS model.';
      res.status(500).json({ error: message });
    }
  });

  // API: Enterprise Quote / Inquiry submission persisted to PostgreSQL
  app.post('/api/inquiries', async (req, res) => {
    const { name, email, company, phone, quantity, timeline, models, notes } =
      req.body ?? {};

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof email !== 'string' ||
      !email.includes('@') ||
      typeof company !== 'string' ||
      !company.trim()
    ) {
      res.status(400).json({
        error: 'Valid name, work email, and company name are required.',
      });
      return;
    }

    const referenceId = `RFQ-${Date.now().toString(36).toUpperCase()}`;
    const record: StoredInquiry = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      phone: typeof phone === 'string' && phone.trim() ? phone.trim() : undefined,
      quantity: Math.max(1, Number(quantity) || 1),
      timeline: typeof timeline === 'string' && timeline.trim() ? timeline.trim() : 'Immediate',
      models: Array.isArray(models)
        ? models.filter((m): m is string => typeof m === 'string' && m.trim().length > 0)
        : [],
      notes: typeof notes === 'string' && notes.trim() ? notes.trim() : undefined,
    };

    try {
      if (isDatabaseConfigured()) {
        await saveQuoteInquiryToDb(record.referenceId, {
          name: record.name,
          email: record.email,
          company: record.company,
          phone: record.phone,
          quantity: record.quantity,
          timeline: record.timeline,
          models: record.models,
          notes: record.notes,
        });
      } else {
        memoryInquiryLog.push(record);
      }

      res.status(201).json({
        status: 'received',
        referenceId: record.referenceId,
        receivedAt: record.receivedAt,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Failed to save quote inquiry.';
      res.status(500).json({ error: message });
    }
  });

  const publicDir = path.resolve(__dirname, 'public');
  app.use(express.static(publicDir));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UPSSpec server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
