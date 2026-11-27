import React from 'react';

interface HeaderProps {
  currentPath: string;
  compareCount: number;
  onNavigate: (path: string) => void;
  onOpenQuote: (models?: string[]) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  compareCount,
  onNavigate,
  onOpenQuote,
}) => {
  const isDirectory = currentPath === '/' || currentPath.startsWith('/ups/');
  const isCompare = currentPath === '/compare';
  const isBlog = currentPath === '/blog' || currentPath.startsWith('/blog/');
  const isMethodology = currentPath === '/methodology';
  const isSitemap = currentPath === '/sitemap';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 rounded"
        >
          UPSSpec
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isDirectory
                ? 'text-slate-900 border-sky-700'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Directory
          </a>
          <a
            href="/compare"
            onClick={(e) => handleNavClick(e, '/compare')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors tabular-nums ${
              isCompare
                ? 'text-slate-900 border-sky-700'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Compare ({compareCount})
          </a>
          <a
            href="/blog"
            onClick={(e) => handleNavClick(e, '/blog')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isBlog
                ? 'text-slate-900 border-sky-700'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Blog
          </a>
          <a
            href="/methodology"
            onClick={(e) => handleNavClick(e, '/methodology')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isMethodology
                ? 'text-slate-900 border-sky-700'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Methodology
          </a>
          <a
            href="/sitemap"
            onClick={(e) => handleNavClick(e, '/sitemap')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isSitemap
                ? 'text-slate-900 border-sky-700'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            XML Sitemap
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Get a Quote
          </button>
        </div>
      </div>

      {/* Compact single-row mobile nav strip (under 15% viewport cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-5 overflow-x-auto text-xs font-medium text-slate-600"
      >
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className={`whitespace-nowrap shrink-0 ${isDirectory ? 'text-sky-700 font-semibold' : ''}`}
        >
          Directory
        </a>
        <a
          href="/compare"
          onClick={(e) => handleNavClick(e, '/compare')}
          className={`whitespace-nowrap shrink-0 tabular-nums ${
            isCompare ? 'text-sky-700 font-semibold' : ''
          }`}
        >
          Compare ({compareCount})
        </a>
        <a
          href="/blog"
          onClick={(e) => handleNavClick(e, '/blog')}
          className={`whitespace-nowrap shrink-0 ${
            isBlog ? 'text-sky-700 font-semibold' : ''
          }`}
        >
          Blog
        </a>
        <a
          href="/methodology"
          onClick={(e) => handleNavClick(e, '/methodology')}
          className={`whitespace-nowrap shrink-0 ${
            isMethodology ? 'text-sky-700 font-semibold' : ''
          }`}
        >
          Methodology
        </a>
        <a
          href="/sitemap"
          onClick={(e) => handleNavClick(e, '/sitemap')}
          className={`whitespace-nowrap shrink-0 ${isSitemap ? 'text-sky-700 font-semibold' : ''}`}
        >
          XML Sitemap
        </a>
      </nav>
    </header>
  );
};
