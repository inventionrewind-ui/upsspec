import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  GitCompare,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { BlogArticleView, BlogIndexView } from './components/BlogView.tsx';
import { CatalogTable } from './components/CatalogTable.tsx';
import { CompareView } from './components/CompareView.tsx';
import { FilterSidebar, matchesCapacityTier } from './components/FilterSidebar.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { MethodologyView } from './components/MethodologyView.tsx';
import { ModelDetailView } from './components/ModelDetailView.tsx';
import { QuoteModal } from './components/QuoteModal.tsx';
import { SitemapView } from './components/SitemapView.tsx';
import { BLOG_POSTS } from './data/blogPosts.ts';
import { UPS_MODELS } from './data/upsModels.ts';
import type { FilterState, SortDirection, SortField, UpsModel } from './types/ups.ts';
import {
  applyRouteSeo,
  getBlogArticleSeo,
  getBlogIndexSeo,
  getCompareSeo,
  getDirectorySeo,
  getMethodologySeo,
  getModelSeo,
  getSitemapSeo,
} from './utils/seo.ts';

const EMPTY_FILTERS: FilterState = {
  search: '',
  brands: [],
  topologies: [],
  formFactors: [],
  batteryTypes: [],
  voltageClasses: [],
  capacityTiers: [],
};

const COMPARE_STORAGE_KEY = 'upsspec_compare_ids_v1';

function loadInitialCompareIds(): string[] {
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return ['apc-smt1500rm2uc', 'eaton-9px1500rt'];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id) => UPS_MODELS.some((m) => m.id === id)).slice(0, 4);
    }
  } catch {
    // ignore storage errors
  }
  return ['apc-smt1500rm2uc', 'eaton-9px1500rt'];
}

export default function App() {
  const [models, setModels] = useState<UpsModel[]>(UPS_MODELS);
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sortField, setSortField] = useState<SortField>('capacityVA');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [compareIds, setCompareIds] = useState<string[]>(loadInitialCompareIds);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModels, setQuoteModels] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/api/ups')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.models) && data.models.length > 0) {
          setModels(data.models);
        }
      })
      .catch(() => {
        // Keep bundled catalog on transient network error
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist compare selection
  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  // Listen to browser back/forward
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openQuoteModal = (models: string[] = []) => {
    setQuoteModels(models);
    setQuoteModalOpen(true);
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  // Route matching
  const matchedModel = useMemo(() => {
    if (!currentPath.startsWith('/ups/')) return null;
    const slug = currentPath.replace(/^\/ups\//, '').replace(/\/+$/, '');
    return models.find((m) => m.slug === slug) || null;
  }, [currentPath, models]);

  const matchedBlogPost = useMemo(() => {
    if (!currentPath.startsWith('/blog/')) return null;
    const slug = currentPath.replace(/^\/blog\//, '').replace(/\/+$/, '');
    return BLOG_POSTS.find((p) => p.slug === slug) || null;
  }, [currentPath]);

  // Apply dynamic SEO title, meta description, canonical, and JSON-LD
  useEffect(() => {
    if (currentPath === '/compare') {
      applyRouteSeo(getCompareSeo(compareIds.length));
    } else if (currentPath === '/blog') {
      applyRouteSeo(getBlogIndexSeo());
    } else if (matchedBlogPost) {
      applyRouteSeo(getBlogArticleSeo(matchedBlogPost));
    } else if (currentPath === '/methodology') {
      applyRouteSeo(getMethodologySeo());
    } else if (currentPath === '/sitemap') {
      applyRouteSeo(getSitemapSeo());
    } else if (matchedModel) {
      applyRouteSeo(getModelSeo(matchedModel));
    } else {
      applyRouteSeo(getDirectorySeo(models.length));
    }
  }, [currentPath, matchedModel, matchedBlogPost, compareIds.length, models.length]);

  const activeFilterCount =
    filters.brands.length +
    filters.topologies.length +
    filters.formFactors.length +
    filters.batteryTypes.length +
    filters.voltageClasses.length +
    filters.capacityTiers.length +
    (filters.search.trim() ? 1 : 0);

  const filteredAndSortedModels = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const filtered = models.filter((m) => {
      if (q) {
        const haystack =
          `${m.modelName} ${m.sku} ${m.brand} ${m.series} ${m.topology} ${m.inputPlugType} ${m.outputOutlets} ${m.batteryType} ${m.rackHeightLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.brands.length > 0 && !filters.brands.includes(m.brand)) {
        return false;
      }
      if (filters.topologies.length > 0 && !filters.topologies.includes(m.topology)) {
        return false;
      }
      if (filters.formFactors.length > 0 && !filters.formFactors.includes(m.formFactor)) {
        return false;
      }
      if (filters.batteryTypes.length > 0 && !filters.batteryTypes.includes(m.batteryType)) {
        return false;
      }
      if (
        filters.voltageClasses.length > 0 &&
        !filters.voltageClasses.includes(m.inputVoltageClass)
      ) {
        return false;
      }
      if (
        filters.capacityTiers.length > 0 &&
        !filters.capacityTiers.some((tier) => matchesCapacityTier(m.capacityVA, tier))
      ) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'capacityVA') {
        cmp = a.capacityVA - b.capacityVA;
      } else if (sortField === 'capacityWatts') {
        cmp = a.capacityWatts - b.capacityWatts;
      } else {
        cmp = String(a[sortField]).localeCompare(String(b[sortField]));
      }
      return sortDirection === 'asc' ? cmp : -cmp;
    });
  }, [models, filters, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Brand',
      'Model Name',
      'SKU',
      'Topology',
      'Capacity (VA)',
      'Capacity (W)',
      'Form Factor',
      'Rack Height',
      'Input Voltage',
      'Input Plug',
      'Output Outlets',
      'Battery Type',
      'Runtime 50% (min)',
      'Runtime 100% (min)',
      'Source URL',
      'Last Verified',
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const lines = [
      headers.map(escapeCell).join(','),
      ...filteredAndSortedModels.map((m) =>
        [
          m.brand,
          m.modelName,
          m.sku,
          m.topology,
          m.capacityVA,
          m.capacityWatts,
          m.formFactor,
          m.rackHeightLabel,
          m.inputVoltage,
          m.inputPlugType,
          m.outputOutlets,
          m.batteryType,
          m.runtimeHalfLoadMin,
          m.runtimeFullLoadMin,
          m.sourceUrl,
          m.lastVerified,
        ]
          .map(escapeCell)
          .join(',')
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'upsspec-catalog-export.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const lithiumCount = filteredAndSortedModels.filter(
    (m) => m.batteryType === 'Lithium-Ion'
  ).length;
  const onlineCount = filteredAndSortedModels.filter(
    (m) => m.topology === 'Online Double-Conversion'
  ).length;
  const minVa =
    filteredAndSortedModels.length > 0
      ? Math.min(...filteredAndSortedModels.map((m) => m.capacityVA))
      : 0;
  const maxVa =
    filteredAndSortedModels.length > 0
      ? Math.max(...filteredAndSortedModels.map((m) => m.capacityVA))
      : 0;

  const renderMainContent = () => {
    if (currentPath === '/compare') {
      return (
        <CompareView
          allModels={models}
          compareIds={compareIds}
          onSetCompareIds={setCompareIds}
          onNavigate={navigate}
          onOpenQuote={openQuoteModal}
        />
      );
    }

    if (currentPath === '/blog') {
      return (
        <BlogIndexView
          onNavigate={navigate}
          onOpenQuote={openQuoteModal}
        />
      );
    }

    if (currentPath.startsWith('/blog/')) {
      if (matchedBlogPost) {
        return (
          <BlogArticleView
            post={matchedBlogPost}
            allModels={models}
            onNavigate={navigate}
            onSetCompareIds={setCompareIds}
            onOpenQuote={openQuoteModal}
          />
        );
      }
      return (
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Article Not Found</h1>
          <p className="text-sm text-slate-600 mt-2">
            The requested engineering guide could not be found.
          </p>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-5 px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md cursor-pointer"
          >
            Return to Blog
          </button>
        </div>
      );
    }

    if (currentPath === '/methodology') {
      return (
        <MethodologyView
          totalModels={models.length}
          onNavigate={navigate}
          onOpenQuote={openQuoteModal}
        />
      );
    }

    if (currentPath === '/sitemap') {
      return <SitemapView allModels={models} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/ups/')) {
      if (matchedModel) {
        return (
          <ModelDetailView
            model={matchedModel}
            allModels={models}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onNavigate={navigate}
            onOpenQuote={openQuoteModal}
          />
        );
      }
      return (
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            UPS Specification Not Found
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            The requested model slug does not exist in the UPSSpec catalog.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-5 px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md cursor-pointer"
          >
            Return to Directory
          </button>
        </div>
      );
    }

    // Default Directory View ('/')
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Directory Hero & Summary Strip */}
        <section className="pb-6 border-b border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2 mb-2">
                <span>upsspec.com</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{models.length} Verified Models</span>
                <span aria-hidden="true">·</span>
                <span>APC, Eaton, CyberPower, Tripp Lite, Vertiv</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Commercial & Server-Room UPS Specification Directory
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Filter rackmount and tower uninterruptible power supplies by topology, VA/Watt output, rack height, input plug, and battery chemistry.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-[380px] shrink-0">
              <label htmlFor="directory-search" className="sr-only">
                Search models, SKU, plug type, or outlets
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="directory-search"
                  type="search"
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  placeholder="Search SKU, model, L5-30P, C19, Lithium..."
                  className="w-full pl-9 pr-9 py-2.5 text-sm border border-slate-300 rounded-md bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
                {filters.search && (
                  <button
                    type="button"
                    onClick={() => setFilters({ ...filters, search: '' })}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 4-column Summary Metrics Strip */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-lg divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-slate-50/70">
            <div className="px-4 py-3">
              <div className="text-xs text-slate-500">Matching Units</div>
              <div className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {filteredAndSortedModels.length} / {models.length}
              </div>
            </div>
            <div className="px-4 py-3">
              <div className="text-xs text-slate-500">Capacity Span</div>
              <div className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {filteredAndSortedModels.length > 0
                  ? `${minVa.toLocaleString()} – ${maxVa.toLocaleString()} VA`
                  : '—'}
              </div>
            </div>
            <div className="px-4 py-3">
              <div className="text-xs text-slate-500">Online Double-Conversion</div>
              <div className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {onlineCount} models
              </div>
            </div>
            <div className="px-4 py-3">
              <div className="text-xs text-slate-500">Lithium-Ion Equipped</div>
              <div className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {lithiumCount} models
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar + Table Workspace */}
        <div className="mt-6 flex flex-col lg:flex-row items-start gap-5">
          <FilterSidebar
            allModels={models}
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(EMPTY_FILTERS)}
            activeFilterCount={activeFilterCount}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          <div className="flex-1 min-w-0 w-full">
            {/* Table Action Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </button>
                <span className="text-xs text-slate-600 tabular-nums">
                  Showing <strong className="text-slate-900">{filteredAndSortedModels.length}</strong> verified specifications
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/compare')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    compareIds.length > 0
                      ? 'text-sky-800 bg-sky-50 border-sky-300 hover:bg-sky-100'
                      : 'text-slate-600 bg-white border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <GitCompare className="w-3.5 h-3.5" />
                  Compare Selected ({compareIds.length})
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredAndSortedModels.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal(
                      compareIds.length > 0
                        ? models
                            .filter((m) => compareIds.includes(m.id))
                            .map((m) => `${m.modelName} (${m.sku})`)
                        : []
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get a Quote
                </button>
              </div>
            </div>

            <CatalogTable
              models={filteredAndSortedModels}
              compareIds={compareIds}
              sortField={sortField}
              sortDirection={sortDirection}
              onSort={handleSort}
              onToggleCompare={toggleCompare}
              onNavigateModel={(slug) => navigate(`/ups/${slug}`)}
              onResetFilters={() => setFilters(EMPTY_FILTERS)}
              onOpenQuote={openQuoteModal}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentPath={currentPath}
        compareCount={compareIds.length}
        onNavigate={navigate}
        onOpenQuote={openQuoteModal}
      />

      <main className="flex-1">{renderMainContent()}</main>

      <Footer
        totalModels={models.length}
        onNavigate={navigate}
        onOpenQuote={openQuoteModal}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialModels={quoteModels}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
