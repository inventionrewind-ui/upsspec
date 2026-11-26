export type UpsBrand =
  | 'APC / Schneider Electric'
  | 'Eaton'
  | 'CyberPower'
  | 'Tripp Lite'
  | 'Vertiv Liebert';

export type UpsTopology = 'Online Double-Conversion' | 'Line-Interactive';

export type UpsFormFactor =
  | '1U Rack'
  | '2U Rack'
  | '3U Rack'
  | '4U+ Rack'
  | 'Tower/Rack Convertible';

export type BatteryType = 'VRLA' | 'Lithium-Ion';

export type InputVoltageClass = '120V' | '208V / 240V' | '208V' | '230V';

export type CapacityTier = 'under-1500' | '1501-3000' | '3001-6000' | 'over-6000';

export interface UpsModel {
  id: string;
  slug: string;
  modelName: string;
  sku: string;
  brand: UpsBrand;
  series: string;
  topology: UpsTopology;
  capacityVA: number;
  capacityWatts: number;
  formFactor: UpsFormFactor;
  rackHeightLabel: string;
  depthInches: number;
  weightLbs: number;
  inputVoltage: string;
  inputVoltageClass: InputVoltageClass;
  inputPlugType: string;
  outputOutlets: string;
  batteryType: BatteryType;
  runtimeHalfLoadMin: number;
  runtimeFullLoadMin: number;
  efficiencyPct: string;
  networkManagement: string;
  externalBatterySupport: boolean;
  sourceUrl: string;
  lastVerified: string;
  summary: string;
}

export interface FilterState {
  search: string;
  brands: UpsBrand[];
  topologies: UpsTopology[];
  formFactors: UpsFormFactor[];
  batteryTypes: BatteryType[];
  voltageClasses: InputVoltageClass[];
  capacityTiers: CapacityTier[];
}

export type SortField =
  | 'modelName'
  | 'brand'
  | 'capacityVA'
  | 'capacityWatts'
  | 'formFactor'
  | 'lastVerified';

export type SortDirection = 'asc' | 'desc';

export interface QuoteInquiryPayload {
  name: string;
  email: string;
  company: string;
  phone?: string;
  quantity: number;
  timeline: string;
  models: string[];
  notes?: string;
}
