import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts.ts';
import type { UpsBrand, UpsModel } from '../types/ups.ts';
import { generateSitemapXml, SITE_ORIGIN } from '../utils/seo.ts';

interface SitemapViewProps {
  allModels: UpsModel[];
  onNavigate: (path: string) => void;
}

const BRAND_ORDER: UpsBrand[] = [
  'APC / Schneider Electric',
  'Eaton',
  'CyberPower',
  'Tripp Lite',
  'Vertiv Liebert',
];

export const SitemapView: React.FC<SitemapViewProps> = ({ allModels, onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const totalSitemapUrls = 4 + BLOG_POSTS.length + allModels.length;

  const xmlPreview = useMemo(
    () => generateSitemapXml(SITE_ORIGIN, allModels),
    [allModels]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(xmlPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Directory
      </a>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            XML Sitemap & Crawlable Model Index
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Canonical sitemap structure for <span className="font-mono text-slate-900">upsspec.com</span> indexing {totalSitemapUrls} URLs across core directory views, engineering guides, and individual UPS specification pages.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
          </button>
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md"
          >
            <span>Open /sitemap.xml</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Live XML Payload Preview */}
      <section className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-slate-900">
            Generated Sitemap XML Structure (/sitemap.xml)
          </h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {totalSitemapUrls} &lt;url&gt; entries
          </span>
        </div>
        <pre className="p-4 bg-slate-950 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto max-h-80 overflow-y-auto leading-relaxed">
          {xmlPreview}
        </pre>
      </section>

      {/* Blog & Engineering Guides Index */}
      <section className="mt-10">
        <h2 className="text-base font-semibold text-slate-900 mb-3">
          Engineering Guides &amp; Blog Articles
        </h2>
        <div className="border border-slate-200 rounded-lg p-5 bg-white">
          <ul className="space-y-2.5 text-xs sm:text-sm">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug} className="flex items-baseline justify-between gap-4">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="text-sky-700 hover:text-sky-900 hover:underline font-medium"
                >
                  {post.title}
                </a>
                <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0">
                  {post.publishedAt}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Human-Readable Crawlable Directory Index */}
      <section className="mt-8">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          All Verified Specification Pages by Manufacturer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRAND_ORDER.map((brand) => {
            const items = allModels.filter((m) => m.brand === brand);
            return (
              <div key={brand} className="border border-slate-200 rounded-lg p-5 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">{brand}</h3>
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {items.length} models
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs">
                  {items.map((m) => (
                    <li key={m.id} className="flex items-baseline justify-between gap-3">
                      <a
                        href={`/ups/${m.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/ups/${m.slug}`);
                        }}
                        className="text-sky-700 hover:text-sky-900 hover:underline truncate"
                      >
                        {m.modelName}
                      </a>
                      <span className="font-mono tabular-nums text-slate-500 shrink-0">
                        {m.capacityVA}VA · {m.rackHeightLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
