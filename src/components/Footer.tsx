import React from 'react';

interface FooterProps {
  totalModels: number;
  onNavigate: (path: string) => void;
  onOpenQuote: (models?: string[]) => void;
}

export const Footer: React.FC<FooterProps> = ({
  totalModels,
  onNavigate,
  onOpenQuote,
}) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50 mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-slate-900">UPSSpec</p>
            <p className="text-xs text-slate-600 mt-1">
              Commercial & Server-Room UPS Specification Directory · {totalModels} verified models on upsspec.com
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="hover:text-slate-900 whitespace-nowrap"
            >
              Specification Directory
            </a>
            <a
              href="/compare"
              onClick={(e) => handleNav(e, '/compare')}
              className="hover:text-slate-900 whitespace-nowrap"
            >
              Compare Models
            </a>
            <a
              href="/blog"
              onClick={(e) => handleNav(e, '/blog')}
              className="hover:text-slate-900 whitespace-nowrap"
            >
              Blog &amp; Guides
            </a>
            <a
              href="/methodology"
              onClick={(e) => handleNav(e, '/methodology')}
              className="hover:text-slate-900 whitespace-nowrap"
            >
              Verification Methodology
            </a>
            <a
              href="/sitemap"
              onClick={(e) => handleNav(e, '/sitemap')}
              className="hover:text-slate-900 whitespace-nowrap"
            >
              Sitemap Inspector
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 whitespace-nowrap"
            >
              sitemap.xml
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="text-sky-700 hover:text-sky-800 whitespace-nowrap cursor-pointer"
            >
              Enterprise Quote Inquiry
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Specifications compiled from official APC/Schneider Electric, Eaton, CyberPower, Tripp Lite, and Vertiv datasheets.
          </span>
          <span>© 2026 UPSSpec (upsspec.com)</span>
        </div>
      </div>
    </footer>
  );
};
