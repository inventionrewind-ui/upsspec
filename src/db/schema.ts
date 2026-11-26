import {
  boolean,
  integer,
  jsonb,
  pgTable,
  real,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const upsModels = pgTable('ups_models', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  modelName: text('model_name').notNull(),
  sku: text('sku').notNull().unique(),
  brand: text('brand').notNull(),
  series: text('series').notNull(),
  topology: text('topology').notNull(),
  capacityVA: integer('capacity_va').notNull(),
  capacityWatts: integer('capacity_watts').notNull(),
  formFactor: text('form_factor').notNull(),
  rackHeightLabel: text('rack_height_label').notNull(),
  depthInches: real('depth_inches').notNull(),
  weightLbs: real('weight_lbs').notNull(),
  inputVoltage: text('input_voltage').notNull(),
  inputVoltageClass: text('input_voltage_class').notNull(),
  inputPlugType: text('input_plug_type').notNull(),
  outputOutlets: text('output_outlets').notNull(),
  batteryType: text('battery_type').notNull(),
  runtimeHalfLoadMin: real('runtime_half_load_min').notNull(),
  runtimeFullLoadMin: real('runtime_full_load_min').notNull(),
  efficiencyPct: text('efficiency_pct').notNull(),
  networkManagement: text('network_management').notNull(),
  externalBatterySupport: boolean('external_battery_support').notNull(),
  sourceUrl: text('source_url').notNull(),
  lastVerified: text('last_verified').notNull(),
  summary: text('summary').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const quoteInquiries = pgTable('quote_inquiries', {
  id: serial('id').primaryKey(),
  referenceId: text('reference_id').notNull().unique(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  company: text('company').notNull(),
  phone: text('phone'),
  quantity: integer('quantity').notNull().default(1),
  timeline: text('timeline').notNull(),
  models: jsonb('models').$type<string[]>().notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type UpsModelRow = typeof upsModels.$inferSelect;
export type NewUpsModelRow = typeof upsModels.$inferInsert;
export type QuoteInquiryRow = typeof quoteInquiries.$inferSelect;
export type NewQuoteInquiryRow = typeof quoteInquiries.$inferInsert;
