import React from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import type { SortDirection, SortField, UpsModel } from '../types/ups.ts';

interface CatalogTableProps {
  models: UpsModel[];
  compareIds: string[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  onToggleCompare: (id: string) => void;
  onNavigateModel: (slug: string) => void;
  onResetFilters: () => void;
  onOpenQuote: (models: string[]) => void;
}

export const CatalogTable: React.FC<CatalogTableProps> = ({
  models,
  compareIds,
  sortField,
  sortDirection,
  onSort,
  onToggleCompare,
  onNavigateModel,
  onResetFilters,
  onOpenQuote,
}) => {
  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-sky-700 shrink-0" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-sky-700 shrink-0" />
    );
  };

  if (models.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-12 text-center min-h-[420px] flex flex-col items-center justify-center">
        <h3 className="text-base font-semibold text-slate-900">
          No UPS models match the selected specifications
        </h3>
        <p className="text-sm text-slate-600 mt-1.5 max-w-md">
          Try clearing one or more brand, topology, rack height, or voltage filters to expand the catalog results.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto overscroll-x-contain scroll-smooth">
        <table className="w-full min-w-[860px] table-fixed border-collapse text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              <th className="w-[4.5%] py-2.5 pl-3 pr-1.5 text-center">
                <span className="sr-only">Compare</span>
                Cmp
              </th>
              <th className="w-[20.5%] py-2.5 px-2">
                <button
                  type="button"
                  onClick={() => onSort('modelName')}
                  className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                >
                  <span>Model</span>
                  {renderSortIcon('modelName')}
                </button>
              </th>
              <th className="w-[13%] py-2.5 px-2">Topology</th>
              <th className="w-[10.5%] py-2.5 px-2 text-right">
                <button
                  type="button"
                  onClick={() => onSort('capacityVA')}
                  className="inline-flex items-center justify-end gap-1 hover:text-slate-900 cursor-pointer ml-auto"
                >
                  <span>VA / Watts</span>
                  {renderSortIcon('capacityVA')}
                </button>
              </th>
              <th className="w-[7.5%] py-2.5 px-2">
                <button
                  type="button"
                  onClick={() => onSort('formFactor')}
                  className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                >
                  <span>Rack</span>
                  {renderSortIcon('formFactor')}
                </button>
              </th>
              <th className="w-[12%] py-2.5 px-2">Input / Plug</th>
              <th className="w-[14%] py-2.5 px-2">Output Outlets</th>
              <th className="w-[8%] py-2.5 px-2">Battery</th>
              <th className="w-[10%] py-2.5 pl-2 pr-3 text-right">
                <button
                  type="button"
                  onClick={() => onSort('lastVerified')}
                  className="inline-flex items-center justify-end gap-1 hover:text-slate-900 cursor-pointer ml-auto"
                >
                  <span>Verified</span>
                  {renderSortIcon('lastVerified')}
                </button>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px]">
            {models.map((ups) => {
              const isSelected = compareIds.includes(ups.id);
              const compareDisabled = !isSelected && compareIds.length >= 4;

              return (
                <tr
                  key={ups.id}
                  className={`transition-colors hover:bg-slate-50/90 ${
                    isSelected ? 'bg-sky-50/50' : 'bg-white'
                  }`}
                >
                  <td className="py-2.5 pl-3 pr-1.5 text-center align-top">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={compareDisabled}
                      onChange={() => onToggleCompare(ups.id)}
                      aria-label={`Select ${ups.modelName} for comparison`}
                      title={
                        compareDisabled
                          ? 'Maximum 4 models can be compared at once'
                          : 'Add to side-by-side comparison'
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-700 accent-sky-700 disabled:opacity-40 cursor-pointer"
                    />
                  </td>

                  <td className="py-2.5 px-2 align-top">
                    <a
                      href={`/ups/${ups.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateModel(ups.slug);
                      }}
                      className="font-semibold text-[13px] text-slate-900 hover:text-sky-700 transition-colors block leading-snug"
                    >
                      {ups.modelName}
                    </a>
                    <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1 flex-wrap">
                      <span>{ups.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{ups.sku}</span>
                    </div>
                  </td>

                  <td className="py-2.5 px-2 align-top text-xs text-slate-700 leading-snug">
                    <span
                      className={
                        ups.topology === 'Online Double-Conversion'
                          ? 'font-medium text-slate-900'
                          : 'text-slate-600'
                      }
                    >
                      {ups.topology}
                    </span>
                  </td>

                  <td className="py-2.5 px-2 align-top text-right font-mono tabular-nums">
                    <div className="text-[13px] font-semibold text-slate-900 whitespace-nowrap">
                      {ups.capacityVA.toLocaleString()} VA
                    </div>
                    <div className="text-[11px] text-slate-500 whitespace-nowrap">
                      {ups.capacityWatts.toLocaleString()} W
                    </div>
                  </td>

                  <td className="py-2.5 px-2 align-top text-xs text-slate-700 font-mono tabular-nums">
                    <div className="font-medium text-slate-900 leading-snug">
                      {ups.rackHeightLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{ups.depthInches}" D</div>
                  </td>

                  <td className="py-2.5 px-2 align-top text-xs text-slate-700">
                    <div className="font-mono tabular-nums font-medium text-slate-900 leading-snug">
                      {ups.inputVoltage}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate" title={ups.inputPlugType}>
                      {ups.inputPlugType}
                    </div>
                  </td>

                  <td className="py-2.5 px-2 align-top text-xs text-slate-700 leading-snug">
                    {ups.outputOutlets}
                  </td>

                  <td className="py-2.5 px-2 align-top text-xs">
                    <span
                      className={
                        ups.batteryType === 'Lithium-Ion'
                          ? 'font-semibold text-sky-800 whitespace-nowrap'
                          : 'text-slate-700 whitespace-nowrap'
                      }
                    >
                      {ups.batteryType}
                    </span>
                  </td>

                  <td className="py-2.5 pl-2 pr-3 align-top text-right text-xs">
                    <div className="font-mono tabular-nums text-[11px] text-slate-600 whitespace-nowrap">
                      {ups.lastVerified}
                    </div>
                    <div className="mt-1 flex items-center justify-end gap-2">
                      <a
                        href={ups.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[11px] text-slate-500 hover:text-sky-700"
                        title="Official manufacturer specification page"
                      >
                        <span>Spec</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenQuote([`${ups.modelName} (${ups.sku})`])}
                        className="text-[11px] text-sky-700 hover:text-sky-900 font-semibold cursor-pointer"
                      >
                        Quote
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
