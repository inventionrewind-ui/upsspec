import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import type {
  BatteryType,
  CapacityTier,
  FilterState,
  InputVoltageClass,
  UpsBrand,
  UpsFormFactor,
  UpsModel,
  UpsTopology,
} from '../types/ups.ts';

interface FilterSidebarProps {
  allModels: UpsModel[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  activeFilterCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const BRAND_OPTIONS: UpsBrand[] = [
  'APC / Schneider Electric',
  'Eaton',
  'CyberPower',
  'Tripp Lite',
  'Vertiv Liebert',
];

const TOPOLOGY_OPTIONS: UpsTopology[] = [
  'Online Double-Conversion',
  'Line-Interactive',
];

const FORM_FACTOR_OPTIONS: UpsFormFactor[] = [
  '1U Rack',
  '2U Rack',
  '3U Rack',
  '4U+ Rack',
  'Tower/Rack Convertible',
];

const BATTERY_OPTIONS: BatteryType[] = ['Lithium-Ion', 'VRLA'];

const VOLTAGE_OPTIONS: InputVoltageClass[] = ['120V', '208V / 240V'];

const CAPACITY_OPTIONS: { value: CapacityTier; label: string }[] = [
  { value: 'under-1500', label: '500 – 1,500 VA' },
  { value: '1501-3000', label: '1,501 – 3,000 VA' },
  { value: '3001-6000', label: '3,001 – 6,000 VA' },
  { value: 'over-6000', label: 'Over 6,000 VA' },
];

export function matchesCapacityTier(va: number, tier: CapacityTier): boolean {
  if (tier === 'under-1500') return va <= 1500;
  if (tier === '1501-3000') return va > 1500 && va <= 3000;
  if (tier === '3001-6000') return va > 3000 && va <= 6000;
  return va > 6000;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  allModels,
  filters,
  onChange,
  onReset,
  activeFilterCount,
  mobileOpen,
  onCloseMobile,
}) => {
  const toggleArrayValue = <T extends string>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const countBrand = (brand: UpsBrand) =>
    allModels.filter((m) => m.brand === brand).length;

  const countTopology = (topology: UpsTopology) =>
    allModels.filter((m) => m.topology === topology).length;

  const countFormFactor = (formFactor: UpsFormFactor) =>
    allModels.filter((m) => m.formFactor === formFactor).length;

  const countBattery = (battery: BatteryType) =>
    allModels.filter((m) => m.batteryType === battery).length;

  const countVoltage = (voltage: InputVoltageClass) =>
    allModels.filter((m) => m.inputVoltageClass === voltage).length;

  const countCapacity = (tier: CapacityTier) =>
    allModels.filter((m) => matchesCapacityTier(m.capacityVA, tier)).length;

  const sidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <span className="text-sm font-semibold text-slate-900">
          Filter Specifications
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Brand */}
      <fieldset>
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          Manufacturer / Brand
        </legend>
        <div className="space-y-2">
          {BRAND_OPTIONS.map((brand) => {
            const checked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        brands: toggleArrayValue(filters.brands, brand),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{brand}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countBrand(brand)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Topology */}
      <fieldset className="pt-4 border-t border-slate-200">
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          UPS Topology
        </legend>
        <div className="space-y-2">
          {TOPOLOGY_OPTIONS.map((topology) => {
            const checked = filters.topologies.includes(topology);
            return (
              <label
                key={topology}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        topologies: toggleArrayValue(filters.topologies, topology),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{topology}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countTopology(topology)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Rack Size / Form Factor */}
      <fieldset className="pt-4 border-t border-slate-200">
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          Rack Size & Form Factor
        </legend>
        <div className="space-y-2">
          {FORM_FACTOR_OPTIONS.map((ff) => {
            const checked = filters.formFactors.includes(ff);
            return (
              <label
                key={ff}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        formFactors: toggleArrayValue(filters.formFactors, ff),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{ff}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countFormFactor(ff)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* VA Capacity */}
      <fieldset className="pt-4 border-t border-slate-200">
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          Capacity Class (VA)
        </legend>
        <div className="space-y-2">
          {CAPACITY_OPTIONS.map((opt) => {
            const checked = filters.capacityTiers.includes(opt.value);
            return (
              <label
                key={opt.value}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        capacityTiers: toggleArrayValue(filters.capacityTiers, opt.value),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{opt.label}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countCapacity(opt.value)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Battery Chemistry */}
      <fieldset className="pt-4 border-t border-slate-200">
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          Battery Chemistry
        </legend>
        <div className="space-y-2">
          {BATTERY_OPTIONS.map((bat) => {
            const checked = filters.batteryTypes.includes(bat);
            return (
              <label
                key={bat}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        batteryTypes: toggleArrayValue(filters.batteryTypes, bat),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{bat}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countBattery(bat)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Input Voltage */}
      <fieldset className="pt-4 border-t border-slate-200">
        <legend className="text-xs font-semibold text-slate-900 mb-2.5">
          Input Voltage
        </legend>
        <div className="space-y-2">
          {VOLTAGE_OPTIONS.map((voltage) => {
            const checked = filters.voltageClasses.includes(voltage);
            return (
              <label
                key={voltage}
                className="flex items-center justify-between gap-2 text-sm text-slate-700 hover:text-slate-900 cursor-pointer select-none"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        ...filters,
                        voltageClasses: toggleArrayValue(filters.voltageClasses, voltage),
                      })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-700 accent-sky-700 cursor-pointer"
                  />
                  <span className="truncate">{voltage}</span>
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                  {countVoltage(voltage)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Specification filters"
        className="hidden lg:block w-[252px] shrink-0"
      >
        <div className="sticky top-24 bg-slate-50/70 border border-slate-200 rounded-lg p-4">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-xl z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-slate-900">Filters</span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filter drawer"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
