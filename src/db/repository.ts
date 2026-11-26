import { asc, eq } from 'drizzle-orm';
import type { QuoteInquiryPayload, UpsModel } from '../types/ups.ts';
import { getDb } from './index.ts';
import { quoteInquiries, upsModels } from './schema.ts';

export async function listUpsModelsFromDb(): Promise<UpsModel[] | null> {
  const db = getDb();
  if (!db) return null;

  try {
    const rows = await db
      .select()
      .from(upsModels)
      .orderBy(asc(upsModels.capacityVA), asc(upsModels.modelName));

    return rows.map((row) => ({
      id: row.id,
      slug: row.slug,
      modelName: row.modelName,
      sku: row.sku,
      brand: row.brand as UpsModel['brand'],
      series: row.series,
      topology: row.topology as UpsModel['topology'],
      capacityVA: row.capacityVA,
      capacityWatts: row.capacityWatts,
      formFactor: row.formFactor as UpsModel['formFactor'],
      rackHeightLabel: row.rackHeightLabel,
      depthInches: row.depthInches,
      weightLbs: row.weightLbs,
      inputVoltage: row.inputVoltage,
      inputVoltageClass: row.inputVoltageClass as UpsModel['inputVoltageClass'],
      inputPlugType: row.inputPlugType,
      outputOutlets: row.outputOutlets,
      batteryType: row.batteryType as UpsModel['batteryType'],
      runtimeHalfLoadMin: row.runtimeHalfLoadMin,
      runtimeFullLoadMin: row.runtimeFullLoadMin,
      efficiencyPct: row.efficiencyPct,
      networkManagement: row.networkManagement,
      externalBatterySupport: row.externalBatterySupport,
      sourceUrl: row.sourceUrl,
      lastVerified: row.lastVerified,
      summary: row.summary,
    }));
  } catch (error) {
    console.error('Database query failed in listUpsModelsFromDb:', error);
    throw new Error('Failed to load UPS specifications from database.', {
      cause: error,
    });
  }
}

export async function getUpsModelBySlugFromDb(
  slug: string
): Promise<UpsModel | null | undefined> {
  const db = getDb();
  if (!db) return undefined;

  try {
    const rows = await db
      .select()
      .from(upsModels)
      .where(eq(upsModels.slug, slug))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      slug: row.slug,
      modelName: row.modelName,
      sku: row.sku,
      brand: row.brand as UpsModel['brand'],
      series: row.series,
      topology: row.topology as UpsModel['topology'],
      capacityVA: row.capacityVA,
      capacityWatts: row.capacityWatts,
      formFactor: row.formFactor as UpsModel['formFactor'],
      rackHeightLabel: row.rackHeightLabel,
      depthInches: row.depthInches,
      weightLbs: row.weightLbs,
      inputVoltage: row.inputVoltage,
      inputVoltageClass: row.inputVoltageClass as UpsModel['inputVoltageClass'],
      inputPlugType: row.inputPlugType,
      outputOutlets: row.outputOutlets,
      batteryType: row.batteryType as UpsModel['batteryType'],
      runtimeHalfLoadMin: row.runtimeHalfLoadMin,
      runtimeFullLoadMin: row.runtimeFullLoadMin,
      efficiencyPct: row.efficiencyPct,
      networkManagement: row.networkManagement,
      externalBatterySupport: row.externalBatterySupport,
      sourceUrl: row.sourceUrl,
      lastVerified: row.lastVerified,
      summary: row.summary,
    };
  } catch (error) {
    console.error('Database query failed in getUpsModelBySlugFromDb:', error);
    throw new Error('Failed to load UPS specification from database.', {
      cause: error,
    });
  }
}

export async function saveQuoteInquiryToDb(
  referenceId: string,
  payload: QuoteInquiryPayload
): Promise<void> {
  const db = getDb();
  if (!db) return;

  try {
    await db.insert(quoteInquiries).values({
      referenceId,
      name: payload.name,
      email: payload.email,
      company: payload.company,
      phone: payload.phone ?? null,
      quantity: payload.quantity,
      timeline: payload.timeline,
      models: payload.models,
      notes: payload.notes ?? null,
    });
  } catch (error) {
    console.error('Database insert failed in saveQuoteInquiryToDb:', error);
    throw new Error('Failed to persist quote inquiry.', { cause: error });
  }
}
