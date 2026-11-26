import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Plus, X } from 'lucide-react';
import type { UpsModel } from '../types/ups.ts';

interface CompareViewProps {
  allModels: UpsModel[];
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onNavigate: (path: string) => void;
  onOpenQuote: (models: string[]) => void;
}

const PRESETS: { label: string; ids: string[] }[] = [
  {
    label: '3000VA 2U Online Shootout',
    ids: ['apc-srt3000rmxla', 'eaton-9px3000rt', 'cp-ol3000rtxl2u', 'vertiv-gxt5-3000lvrt2uxln'],
  },
  {
    label: '1500VA Lithium-Ion Edge Units',
    ids: ['apc-smtl1500rm3uc', 'eaton-9px1500rt-l', 'cp-pr1500rt2uli', 'vertiv-gxt5-li-1500lvrt2uxln'],
  },
  {
    label: '5kVA – 6kVA 208V Core Racks',
    ids: ['apc-srt5krmxlt', 'apc-srtl5krmxlt', 'eaton-9px6k', 'cp-ol6000rtxl3u'],
  },
];

export const CompareView: React.FC<CompareViewProps> = ({
  allModels,
  compareIds,
  onSetCompareIds,
  onNavigate,
  onOpenQuote,
}) => {
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  const selectedModels: UpsModel[] = compareIds
    .map((id) => allModels.find((m) => m.id === id))
    .filter((m): m is UpsModel => Boolean(m));

  const availableToAdd = allModels.filter((m) => !compareIds.includes(m.id));

  const handleAddModel = (id: string) => {
    if (!id || compareIds.includes(id) || compareIds.length >= 4) return;
    onSetCompareIds([...compareIds, id]);
  };

  const handleRemoveModel = (id: string) => {
    onSetCompareIds(compareIds.filter((item) => item !== id));
  };

  const rows: {
    label: string;
    getValue: (m: UpsModel) => string;
    mono?: boolean;
  }[] = [
    { label: 'Brand', getValue: (m) => m.brand },
    { label: 'SKU / Part Number', getValue: (m) => m.sku, mono: true },
    { label: 'Product Series', getValue: (m) => m.series },
    { label: 'Topology', getValue: (m) => m.topology },
    { label: 'Apparent Power (VA)', getValue: (m) => `${m.capacityVA.toLocaleString()} VA`, mono: true },
    { label: 'Real Power (Watts)', getValue: (m) => `${m.capacityWatts.toLocaleString()} W`, mono: true },
    {
      label: 'Power Factor',
      getValue: (m) => (m.capacityWatts / m.capacityVA).toFixed(2),
      mono: true,
    },
    { label: 'Form Factor Category', getValue: (m) => m.formFactor },
    { label: 'Rack Height / Mounting', getValue: (m) => m.rackHeightLabel, mono: true },
    { label: 'Chassis Depth', getValue: (m) => `${m.depthInches} in`, mono: true },
    { label: 'Unit Weight', getValue: (m) => `${m.weightLbs} lbs`, mono: true },
    { label: 'Input Voltage', getValue: (m) => m.inputVoltage, mono: true },
    { label: 'Input Plug Type', getValue: (m) => m.inputPlugType, mono: true },
    { label: 'Output Outlets', getValue: (m) => m.outputOutlets },
    { label: 'Battery Chemistry', getValue: (m) => m.batteryType },
    { label: 'Runtime @ 50% Load', getValue: (m) => `${m.runtimeHalfLoadMin} min`, mono: true },
    { label: 'Runtime @ 100% Load', getValue: (m) => `${m.runtimeFullLoadMin} min`, mono: true },
    {
      label: 'External Battery Support',
      getValue: (m) => (m.externalBatterySupport ? 'Yes' : 'No'),
    },
    { label: 'Efficiency', getValue: (m) => m.efficiencyPct, mono: true },
    { label: 'Network Management', getValue: (m) => m.networkManagement },
    { label: 'Last Verified', getValue: (m) => m.lastVerified, mono: true },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Full Directory
          </a>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Side-by-Side UPS Specification Comparison
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Compare up to 4 commercial and server-room UPS systems across electrical ratings, rack dimensions, receptacles, and battery chemistry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none px-3 py-2 border border-slate-200 rounded-md bg-slate-50">
            <input
              type="checkbox"
              checked={highlightDiffs}
              onChange={(e) => setHighlightDiffs(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-300 accent-sky-700"
            />
            Highlight Differences
          </label>

          {selectedModels.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => onSetCompareIds([])}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md bg-white cursor-pointer"
              >
                Clear Selection
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenQuote(selectedModels.map((m) => `${m.modelName} (${m.sku})`))
                }
                className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors cursor-pointer"
              >
                Quote Selected ({selectedModels.length})
              </button>
            </>
          )}
        </div>
      </div>

      {/* Quick Presets & Add Selector */}
      <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-600 mr-1">Load Preset:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onSetCompareIds(preset.ids)}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-sky-400 hover:text-sky-800 rounded transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {compareIds.length < 4 && (
          <div className="flex items-center gap-2">
            <Plus className="w-4 h-4 text-slate-500 shrink-0" />
            <select
              aria-label="Add a UPS model to compare"
              value=""
              onChange={(e) => handleAddModel(e.target.value)}
              className="text-xs sm:text-sm border border-slate-300 rounded-md px-3 py-1.5 bg-white text-slate-800 max-w-xs focus:outline-none focus:border-sky-700"
            >
              <option value="">Add a UPS model ({compareIds.length}/4)...</option>
              {availableToAdd.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.brand} — {m.sku} ({m.capacityVA}VA, {m.rackHeightLabel})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {selectedModels.length === 0 ? (
        <div className="mt-6 border border-slate-200 rounded-lg p-12 text-center bg-white">
          <h2 className="text-base font-semibold text-slate-900">
            No UPS models currently selected for comparison
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 max-w-lg mx-auto">
            Choose a preset above, pick models from the dropdown, or return to the specification directory and check up to 4 units.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onSetCompareIds(PRESETS[0].ids)}
              className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md cursor-pointer"
            >
              Load 3000VA 2U Online Comparison
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
            >
              Browse Directory
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 border border-slate-200 rounded-lg overflow-hidden bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="w-[210px] p-4 text-xs font-semibold text-slate-600 align-bottom">
                    Specification Parameter
                  </th>
                  {selectedModels.map((m) => (
                    <th key={m.id} className="p-4 align-top min-w-[220px] border-l border-slate-200">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={`/ups/${m.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/ups/${m.slug}`);
                          }}
                          className="text-sm font-semibold text-slate-900 hover:text-sky-700 leading-snug"
                        >
                          {m.modelName}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemoveModel(m.id)}
                          aria-label={`Remove ${m.modelName} from comparison`}
                          className="p-1 text-slate-400 hover:text-slate-900 rounded cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs font-normal">
                        <a
                          href={m.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-sky-700"
                        >
                          Datasheet <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onOpenQuote([`${m.modelName} (${m.sku})`])}
                          className="text-sky-700 hover:text-sky-800 font-medium cursor-pointer"
                        >
                          Quote
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {rows.map((row) => {
                  const values = selectedModels.map((m) => row.getValue(m));
                  const hasDiff = new Set(values).size > 1;
                  const rowHighlight = highlightDiffs && hasDiff;

                  return (
                    <tr
                      key={row.label}
                      className={rowHighlight ? 'bg-amber-50/60' : 'hover:bg-slate-50/70'}
                    >
                      <td className="px-4 py-3 text-xs font-medium text-slate-600 bg-slate-50/40">
                        {row.label}
                      </td>
                      {selectedModels.map((m, idx) => (
                        <td
                          key={m.id}
                          className={`px-4 py-3 border-l border-slate-200 text-slate-900 ${
                            row.mono ? 'font-mono tabular-nums text-xs sm:text-sm' : 'text-sm'
                          }`}
                        >
                          {values[idx]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
