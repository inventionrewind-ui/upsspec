import 'dotenv/config';
import { sql } from 'drizzle-orm';
import { UPS_MODELS } from '../data/upsModels.ts';
import { getDb, isDatabaseConfigured } from './index.ts';
import { upsModels } from './schema.ts';

async function seed() {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL environment variable is required to seed Neon PostgreSQL.');
  }

  const db = getDb();
  if (!db) {
    throw new Error('Could not initialize Drizzle database client.');
  }

  for (const model of UPS_MODELS) {
    await db
      .insert(upsModels)
      .values({
        id: model.id,
        slug: model.slug,
        modelName: model.modelName,
        sku: model.sku,
        brand: model.brand,
        series: model.series,
        topology: model.topology,
        capacityVA: model.capacityVA,
        capacityWatts: model.capacityWatts,
        formFactor: model.formFactor,
        rackHeightLabel: model.rackHeightLabel,
        depthInches: model.depthInches,
        weightLbs: model.weightLbs,
        inputVoltage: model.inputVoltage,
        inputVoltageClass: model.inputVoltageClass,
        inputPlugType: model.inputPlugType,
        outputOutlets: model.outputOutlets,
        batteryType: model.batteryType,
        runtimeHalfLoadMin: model.runtimeHalfLoadMin,
        runtimeFullLoadMin: model.runtimeFullLoadMin,
        efficiencyPct: model.efficiencyPct,
        networkManagement: model.networkManagement,
        externalBatterySupport: model.externalBatterySupport,
        sourceUrl: model.sourceUrl,
        lastVerified: model.lastVerified,
        summary: model.summary,
      })
      .onConflictDoUpdate({
        target: upsModels.id,
        set: {
          slug: model.slug,
          modelName: model.modelName,
          sku: model.sku,
          brand: model.brand,
          series: model.series,
          topology: model.topology,
          capacityVA: model.capacityVA,
          capacityWatts: model.capacityWatts,
          formFactor: model.formFactor,
          rackHeightLabel: model.rackHeightLabel,
          depthInches: model.depthInches,
          weightLbs: model.weightLbs,
          inputVoltage: model.inputVoltage,
          inputVoltageClass: model.inputVoltageClass,
          inputPlugType: model.inputPlugType,
          outputOutlets: model.outputOutlets,
          batteryType: model.batteryType,
          runtimeHalfLoadMin: model.runtimeHalfLoadMin,
          runtimeFullLoadMin: model.runtimeFullLoadMin,
          efficiencyPct: model.efficiencyPct,
          networkManagement: model.networkManagement,
          externalBatterySupport: model.externalBatterySupport,
          sourceUrl: model.sourceUrl,
          lastVerified: model.lastVerified,
          summary: model.summary,
          updatedAt: new Date(),
        },
      });
  }

  const countRes = await db.execute(sql`SELECT count(*)::int AS total FROM ups_models`);
  const total = countRes.rows[0]?.total ?? 0;
  console.log(`Seeded ups_models table in PostgreSQL. Total rows: ${total}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Failed to seed Neon PostgreSQL:', err);
  process.exit(1);
});
