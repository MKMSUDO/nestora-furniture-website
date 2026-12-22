import { useState, useEffect, useRef, useMemo, type FormEvent } from 'react';
import { Search, Menu, X, Bookmark } from 'lucide-react';
import { PRODUCTS, type AppRoute, type Category } from '../data/catalogue';
import { filterCatalogueProducts } from '../utils/catalogueFilter';
import { AppLink } from './AppLink';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  quickSearchQuery: string;
  onQuickSearchChange: (value: string) => void;
  shortlistCount: number;
  onOpenShortlist: () => void;
}

const NAV_ITEMS: {
  label: string;
  route: AppRoute;
  match: (r: AppRoute, productCategory: Category | null) => boolean;
}[] = [
  { label: 'Home', route: { page: 'home' }, match: (r) => r.page === 'home' },
  {
    label: 'Our Collection',
    route: { page: 'collection', initialCategory: 'all' },
    match: (r) => r.page === 'collection',
  },
  {
    label: 'Living Room',
    route: { page: 'room', category: 'Living Room' as Category },
    match: (r, cat) =>
      (r.page === 'room' && r.category === 'Living Room') ||
      (r.page === 'product' && cat === 'Living Room'),
  },
  {
    label: 'Bedroom',
    route: { page: 'room', category: 'Bedroom' as Category },
    match: (r, cat) =>
      (r.page === 'room' && r.category === 'Bedroom') ||
      (r.page === 'product' && cat === 'Bedroom'),
  },
  {
    label: 'Dining',
    route: { page: 'room', category: 'Dining' as Category },
    match: (r, cat) =>
      (r.page === 'room' && r.category === 'Dining') ||
      (r.page === 'product' && cat === 'Dining'),
  },
  {
    label: 'Home Décor',
    route: { page: 'room', category: 'Home Décor' as Category },
    match: (r, cat) =>
      (r.page === 'room' && r.category === 'Home Décor') ||
      (r.page === 'product' && cat === 'Home Décor'),
  },
  {
    label: 'Journal',
    route: { page: 'blog' },
    match: (r) => r.page === 'blog' || r.page === 'article',
  },
  { label: 'About Us', route: { page: 'about' }, match: (r) => r.page === 'about' },
  { label: 'Contact', route: { page: 'contact' }, match: (r) => r.page === 'contact' },
];

export function Header({
  route,
  onNavigate,
  quickSearchQuery,
  onQuickSearchChange,
  shortlistCount,
  onOpenShortlist,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeProductCategory: Category | null =
    route.page === 'product'
      ? (PRODUCTS.find((p) => p.id === route.productId)?.category ?? null)
      : null;

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const quickMatchCount = useMemo(
    () =>
      filterCatalogueProducts(PRODUCTS, {
        category: 'all',
        searchQuery: quickSearchQuery,
        material: 'all',
        colour: 'all',
        style: 'all',
      }).length,
    [quickSearchQuery]
  );

  const handleQuickSearchInput = (value: string) => {
    onQuickSearchChange(value);
    if (route.page !== 'collection' && route.page !== 'room' && value.trim().length > 0) {
      onNavigate({ page: 'collection', initialCategory: 'all' });
    }
  };

  const handleQuickSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (route.page === 'room') {
      const roomMatches = filterCatalogueProducts(PRODUCTS, {
        category: route.category,
        searchQuery: quickSearchQuery,
        material: 'all',
        colour: 'all',
        style: 'all',
      }).length;
      if (roomMatches === 0 && quickMatchCount > 0) {
        onNavigate({ page: 'collection', initialCategory: 'all' });
      }
    } else if (route.page !== 'collection') {
      onNavigate({ page: 'collection', initialCategory: 'all' });
    }
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-charcoal/15">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
        <AppLink
          route={{ page: 'home' }}
          onNavigate={onNavigate}
          onAfterClick={() => setMobileOpen(false)}
          className="font-display text-[22px] leading-[30px] tracking-[0.18em] uppercase text-charcoal whitespace-nowrap shrink-0 hover:text-light-primary transition-colors duration-200"
        >
          NESTORA
        </AppLink>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const active = item.match(route, activeProductCategory);
            return (
              <AppLink
                key={item.label}
                route={item.route}
                onNavigate={onNavigate}
                onAfterClick={() => setMobileOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-[13px] xl:text-[14px] leading-5 tracking-[0.25px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'text-charcoal border-b-2 border-light-primary pb-1'
                    : 'text-light-on-surface-variant hover:text-charcoal pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Toggle search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] text-charcoal hover:bg-light-surface-container-low transition-colors duration-200"
          >
            {searchOpen ? <X className="w-[19px] h-[19px]" strokeWidth={1.7} /> : <Search className="w-[19px] h-[19px]" strokeWidth={1.7} />}
          </button>

          <button
            type="button"
            aria-label={`Project shortlist (${shortlistCount} saved)`}
            onClick={onOpenShortlist}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-[2px] text-charcoal hover:bg-light-surface-container-low transition-colors duration-200"
          >
            <Bookmark className="w-[19px] h-[19px]" strokeWidth={1.7} />
            {shortlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-charcoal text-off-white font-mono text-[10px] leading-none tabular-nums">
                {shortlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[2px] text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-200"
          >
            {mobileOpen ? <X className="w-[21px] h-[21px]" strokeWidth={1.6} /> : <Menu className="w-[21px] h-[21px]" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-light-outline-variant bg-light-surface-container-low py-4 px-6 md:px-12 animate-modal-in">
          <form
            role="search"
            onSubmit={handleQuickSearchSubmit}
            className="max-w-[1360px] mx-auto flex items-center gap-4"
          >
            <Search className="w-[18px] h-[18px] text-light-on-surface-variant shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={quickSearchQuery}
              onChange={(e) => handleQuickSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.preventDefault();
                  setSearchOpen(false);
                }
              }}
              aria-label="Search NESTORA catalogue"
              placeholder="Search by piece, category, material, origin, or ref ID..."
              className="w-full bg-transparent border-0 font-body text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:ring-0 focus:outline-none"
            />
            {quickSearchQuery.trim().length > 0 && (
              <span
                aria-live="polite"
                className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.4px] text-light-on-surface-variant whitespace-nowrap shrink-0 tabular-nums"
              >
                {quickMatchCount === 0
                  ? 'No matches'
                  : `${quickMatchCount} ${quickMatchCount === 1 ? 'match' : 'matches'}`}
              </span>
            )}
            {quickSearchQuery && (
              <button
                type="button"
                onClick={() => {
                  onQuickSearchChange('');
                  inputRef.current?.focus();
                }}
                className="font-label text-[12px] tracking-[0.8px] uppercase text-light-primary hover:text-light-on-surface whitespace-nowrap shrink-0 transition-colors"
              >
                Clear
              </button>
            )}
          </form>
        </div>
      )}

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-6 py-6 flex flex-col gap-4 animate-modal-in"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match(route, activeProductCategory);
            return (
              <AppLink
                key={item.label}
                route={item.route}
                onNavigate={onNavigate}
                onAfterClick={() => setMobileOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`text-left font-label text-[14px] leading-5 tracking-[0.4px] font-medium py-1 transition-colors ${
                  active ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
