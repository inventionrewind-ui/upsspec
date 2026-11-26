import React from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  GitCompare,
} from 'lucide-react';
import type { UpsModel } from '../types/ups.ts';

interface ModelDetailViewProps {
  model: UpsModel;
  allModels: UpsModel[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onNavigate: (path: string) => void;
  onOpenQuote: (models: string[]) => void;
}

export const ModelDetailView: React.FC<ModelDetailViewProps> = ({
  model,
  allModels,
  compareIds,
  onToggleCompare,
  onNavigate,
  onOpenQuote,
}) => {
  const isCompared = compareIds.includes(model.id);
  const powerFactor = (model.capacityWatts / model.capacityVA).toFixed(2);

  const alternatives = allModels.filter(
    (m) =>
      m.id !== model.id &&
      Math.abs(m.capacityVA - model.capacityVA) <= 1000 &&
      m.inputVoltageClass === model.inputVoltageClass
  ).slice(0, 4);

  const specGroups: {
    title: string;
    rows: { label: string; value: string; mono?: boolean }[];
  }[] = [
    {
      title: 'Electrical Input & Topology',
      rows: [
        { label: 'UPS Topology', value: model.topology },
        { label: 'Nominal Input Voltage', value: model.inputVoltage, mono: true },
        { label: 'Input Connection / Plug', value: model.inputPlugType, mono: true },
        { label: 'Efficiency Rating', value: model.efficiencyPct, mono: true },
      ],
    },
    {
      title: 'Electrical Output & Capacity',
      rows: [
        {
          label: 'Apparent Power Rating',
          value: `${model.capacityVA.toLocaleString()} VA`,
          mono: true,
        },
        {
          label: 'Real Power Rating',
          value: `${model.capacityWatts.toLocaleString()} W`,
          mono: true,
        },
        { label: 'Output Power Factor', value: powerFactor, mono: true },
        { label: 'Output Receptacles', value: model.outputOutlets },
      ],
    },
    {
      title: 'Battery & Runtime Profile',
      rows: [
        { label: 'Battery Chemistry', value: model.batteryType },
        {
          label: 'Runtime at 50% Load',
          value: `${model.runtimeHalfLoadMin} min`,
          mono: true,
        },
        {
          label: 'Runtime at 100% Load',
          value: `${model.runtimeFullLoadMin} min`,
          mono: true,
        },
        {
          label: 'External Battery Pack Support',
          value: model.externalBatterySupport ? 'Yes (Expandable)' : 'No (Internal Only)',
        },
      ],
    },
    {
      title: 'Physical Form Factor & Management',
      rows: [
        { label: 'Form Factor Category', value: model.formFactor },
        { label: 'Rack Height / Mounting', value: model.rackHeightLabel, mono: true },
        { label: 'Chassis Depth', value: `${model.depthInches} in`, mono: true },
        { label: 'Unit Weight', value: `${model.weightLbs} lbs`, mono: true },
        { label: 'Network Management', value: model.networkManagement },
      ],
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1 hover:text-slate-900 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Directory
        </a>
        <span aria-hidden="true">/</span>
        <span>{model.brand}</span>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 font-mono">{model.sku}</span>
      </nav>

      {/* Primary Header & Actions */}
      <div className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="max-w-3xl">
          <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2 mb-2">
            <span>{model.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{model.series}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">SKU: {model.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">Verified {model.lastVerified}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            {model.modelName}
          </h1>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            {model.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleCompare(model.id)}
            disabled={!isCompared && compareIds.length >= 4}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              isCompared
                ? 'bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-4 h-4" />
                In Compare ({compareIds.length}/4)
              </>
            ) : (
              <>
                <GitCompare className="w-4 h-4" />
                Add to Compare
              </>
            )}
          </button>

          <a
            href={model.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
          >
            <span>Manufacturer Spec</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => onOpenQuote([`${model.modelName} (${model.sku})`])}
            className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            Get Enterprise Quote
          </button>
        </div>
      </div>

      {/* Key Electrical KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/60">
        <div className="p-4 sm:p-5">
          <div className="text-xs text-slate-500">Capacity</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {model.capacityVA.toLocaleString()} VA / {model.capacityWatts.toLocaleString()} W
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-xs text-slate-500">Topology</div>
          <div className="text-lg font-semibold text-slate-900 mt-1">
            {model.topology}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-xs text-slate-500">Rack Height & Depth</div>
          <div className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-1">
            {model.rackHeightLabel} · {model.depthInches}" D
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="text-xs text-slate-500">Battery Chemistry</div>
          <div className="text-lg font-semibold text-slate-900 mt-1">
            {model.batteryType}
          </div>
        </div>
      </div>

      {/* Detailed Spec Tables */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {specGroups.map((group) => (
          <section
            key={group.title}
            className="border border-slate-200 rounded-lg overflow-hidden bg-white"
          >
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
              <h2 className="text-sm font-semibold text-slate-900">{group.title}</h2>
            </div>
            <dl className="divide-y divide-slate-200">
              {group.rows.map((row) => (
                <div
                  key={row.label}
                  className="px-5 py-3 flex items-baseline justify-between gap-4 text-sm"
                >
                  <dt className="text-slate-600 shrink-0">{row.label}</dt>
                  <dd
                    className={`text-right text-slate-900 font-medium ${
                      row.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      {/* Verification Record */}
      <section className="mt-6 border border-slate-200 rounded-lg p-5 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Specification Verification Record
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Last verified on{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {model.lastVerified}
            </span>{' '}
            against official {model.brand} technical documentation.
          </p>
        </div>
        <a
          href={model.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 shrink-0"
        >
          <span className="truncate max-w-xs">{model.sourceUrl}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </section>

      {/* Comparable Alternatives */}
      {alternatives.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">
              Comparable {model.inputVoltageClass} Models in Similar Capacity Range
            </h2>
            {compareIds.length >= 2 && (
              <button
                type="button"
                onClick={() => onNavigate('/compare')}
                className="text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
              >
                Open Comparison Matrix ({compareIds.length})
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {alternatives.map((alt) => (
              <a
                key={alt.id}
                href={`/ups/${alt.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/ups/${alt.slug}`);
                }}
                className="block p-4 border border-slate-200 rounded-lg hover:border-sky-300 bg-white transition-colors"
              >
                <div className="text-xs text-slate-500">{alt.brand}</div>
                <div className="text-sm font-semibold text-slate-900 mt-1 line-clamp-2">
                  {alt.modelName}
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 font-mono tabular-nums flex items-center justify-between">
                  <span>
                    {alt.capacityVA}VA / {alt.capacityWatts}W
                  </span>
                  <span>{alt.rackHeightLabel}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {alt.topology} · {alt.batteryType}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
