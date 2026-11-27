import { BLOG_POSTS, type BlogPostMeta } from '../data/blogPosts.ts';
import { UPS_MODELS } from '../data/upsModels.ts';
import type { UpsModel } from '../types/ups.ts';

export const SITE_ORIGIN = 'https://upsspec.com';

export interface SeoPayload {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd: Record<string, unknown>;
}

export function getDirectorySeo(totalModels: number): SeoPayload {
  return {
    title: 'UPSSpec – Server-Room & Commercial UPS Spec Directory',
    description: `Compare verified technical specifications for ${totalModels} commercial and server-room UPS systems from APC, Eaton, CyberPower, Tripp Lite, and Vertiv.`,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'DataCatalog',
      name: 'UPSSpec Commercial & Server-Room UPS Specification Directory',
      url: `${SITE_ORIGIN}/`,
      description:
        'Structured B2B specification directory of commercial and server-room Uninterruptible Power Supplies covering topology, VA/Watt capacity, rack height, input plugs, outlets, and battery chemistry.',
      dataset: {
        '@type': 'Dataset',
        name: 'Verified Server-Room UPS Specifications',
        description: `Technical catalog of ${totalModels} commercial rackmount and tower UPS models.`,
      },
    },
  };
}

export function getModelSeo(model: UpsModel): SeoPayload {
  return {
    title: `${model.modelName} (${model.sku}) Specs – UPSSpec`,
    description: `${model.brand} ${model.sku}: ${model.capacityVA}VA / ${model.capacityWatts}W ${model.topology} ${model.rackHeightLabel} UPS, ${model.inputPlugType} input, ${model.outputOutlets} outlets, ${model.batteryType} battery.`,
    canonicalPath: `/ups/${model.slug}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: model.modelName,
      sku: model.sku,
      brand: {
        '@type': 'Brand',
        name: model.brand,
      },
      category: 'Uninterruptible Power Supply (UPS)',
      description: model.summary,
      url: `${SITE_ORIGIN}/ups/${model.slug}`,
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Topology', value: model.topology },
        { '@type': 'PropertyValue', name: 'Apparent Power (VA)', value: `${model.capacityVA} VA` },
        { '@type': 'PropertyValue', name: 'Real Power (Watts)', value: `${model.capacityWatts} W` },
        { '@type': 'PropertyValue', name: 'Form Factor', value: model.formFactor },
        { '@type': 'PropertyValue', name: 'Input Voltage', value: model.inputVoltage },
        { '@type': 'PropertyValue', name: 'Input Plug', value: model.inputPlugType },
        { '@type': 'PropertyValue', name: 'Output Outlets', value: model.outputOutlets },
        { '@type': 'PropertyValue', name: 'Battery Type', value: model.batteryType },
        { '@type': 'PropertyValue', name: 'Last Verified', value: model.lastVerified },
      ],
    },
  };
}

export function getCompareSeo(count: number): SeoPayload {
  return {
    title: `Side-by-Side UPS Comparison (${count} Models) – UPSSpec`,
    description:
      'Compare commercial server-room UPS topology, VA/Watt capacity, rack height, input plugs, output receptacles, runtime, and battery chemistry side by side.',
    canonicalPath: '/compare',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'UPS Specification Comparison Matrix',
      url: `${SITE_ORIGIN}/compare`,
    },
  };
}

export function getMethodologySeo(): SeoPayload {
  return {
    title: 'Verification Methodology & UPS Standards – UPSSpec',
    description:
      'How UPSSpec verifies manufacturer datasheets, VA-to-Watt power factors, NEMA/IEC outlet configurations, and battery chemistry classifications.',
    canonicalPath: '/methodology',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'UPSSpec Verification Methodology',
      url: `${SITE_ORIGIN}/methodology`,
    },
  };
}

export function getSitemapSeo(): SeoPayload {
  return {
    title: 'XML Sitemap & Crawlable Model Index – UPSSpec',
    description:
      'Complete XML sitemap structure and crawlable index of all verified commercial and server-room UPS specification pages and guides on UPSSpec.',
    canonicalPath: '/sitemap',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'UPSSpec XML Sitemap',
      url: `${SITE_ORIGIN}/sitemap`,
    },
  };
}

export function getBlogIndexSeo(): SeoPayload {
  return {
    title: 'Server-Room UPS Blog & Technical Guides – UPSSpec',
    description:
      'In-depth server-room UPS comparisons, topology analyses, and rack sizing guides grounded in verified commercial UPS specifications.',
    canonicalPath: '/blog',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'UPSSpec Engineering Blog',
      url: `${SITE_ORIGIN}/blog`,
      description:
        'Technical guides and side-by-side comparisons for commercial and server-room Uninterruptible Power Supplies.',
    },
  };
}

export function getBlogArticleSeo(post: BlogPostMeta): SeoPayload {
  return {
    title: `${post.title} – UPSSpec`,
    description: post.description,
    canonicalPath: `/blog/${post.slug}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'UPSSpec',
        url: `${SITE_ORIGIN}/`,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}/blog/${post.slug}`,
      },
    },
  };
}

export function applyRouteSeo(seo: SeoPayload): void {
  if (typeof document === 'undefined') return;

  document.title = seo.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', `${SITE_ORIGIN}${seo.canonicalPath}`);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = `${SITE_ORIGIN}${seo.canonicalPath}`;

  let ld = document.getElementById('upsspec-jsonld') as HTMLScriptElement | null;
  if (!ld) {
    ld = document.createElement('script');
    ld.id = 'upsspec-jsonld';
    ld.type = 'application/ld+json';
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify(seo.jsonLd, null, 2);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(
  baseUrl: string = SITE_ORIGIN,
  models: UpsModel[] = UPS_MODELS
): string {
  const origin = baseUrl.replace(/\/+$/, '');
  const staticUrls = [
    { loc: `${origin}/`, changefreq: 'weekly', priority: '1.0', lastmod: '2026-11-27' },
    { loc: `${origin}/compare`, changefreq: 'weekly', priority: '0.8', lastmod: '2026-11-27' },
    { loc: `${origin}/blog`, changefreq: 'weekly', priority: '0.8', lastmod: '2026-11-27' },
    { loc: `${origin}/methodology`, changefreq: 'monthly', priority: '0.6', lastmod: '2026-11-10' },
  ];

  const blogUrls = BLOG_POSTS.map((post) => ({
    loc: `${origin}/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: post.publishedAt,
  }));

  const modelUrls = models.map((m) => ({
    loc: `${origin}/ups/${m.slug}`,
    changefreq: 'monthly',
    priority: '0.9',
    lastmod: m.lastVerified,
  }));

  const entries = [...staticUrls, ...blogUrls, ...modelUrls]
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}
