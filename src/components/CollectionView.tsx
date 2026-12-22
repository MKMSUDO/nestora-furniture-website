import { useMemo, useState, useEffect, type MouseEvent } from 'react';
import {
  Search,
  Package,
  LayoutGrid,
  Rows2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  COLOUR_OPTIONS,
  HERO_LIVING_ROOM_IMAGE,
  MATERIAL_OPTIONS,
  PRODUCTS,
  ROOM_METADATA,
  STYLE_OPTIONS,
  type AppRoute,
  type Category,
  type Product,
} from '../data/catalogue';
import { COLLECTION_FAQS, ROOM_FAQS } from '../data/faqs';
import {
  filterCatalogueProducts,
  getAttributeFilterOptions,
  getCategoryCounts,
} from '../utils/catalogueFilter';
import { routeToPath } from '../utils/seo';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { FaqSection } from './FaqSection';

interface CollectionViewProps {
  roomMode?: Category;
  activeCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  materialFilter: string;
  onMaterialFilterChange: (value: string) => void;
  colourFilter: string;
  onColourFilterChange: (value: string) => void;
  styleFilter: string;
  onStyleFilterChange: (value: string) => void;
  onResetFilters: () => void;
  onSelectProduct: (productId: string) => void;
  onNavigate?: (route: AppRoute) => void;
  savedIds: Set<string>;
  onToggleSave: (product: Product) => void;
}

const CATEGORY_TABS: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All Pieces' },
  ...CATEGORIES.map((category) => ({ value: category, label: category })),
];

export function CollectionView({
  roomMode,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchQueryChange,
  materialFilter,
  onMaterialFilterChange,
  colourFilter,
  onColourFilterChange,
  styleFilter,
  onStyleFilterChange,
  onResetFilters,
  onSelectProduct,
  onNavigate,
  savedIds,
  onToggleSave,
}: CollectionViewProps) {
  const [gridDensity, setGridDensity] = useState<'three' | 'two'>(
    roomMode ? 'two' : 'three'
  );
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  useEffect(() => {
    setGridDensity(roomMode ? 'two' : 'three');
    setFiltersExpanded(false);
  }, [roomMode]);

  const effectiveCategory: Category | 'all' = roomMode ?? activeCategory;

  const filterState = useMemo(
    () => ({
      category: effectiveCategory,
      searchQuery,
      material: materialFilter,
      colour: colourFilter,
      style: styleFilter,
    }),
    [effectiveCategory, searchQuery, materialFilter, colourFilter, styleFilter]
  );

  const filteredProducts = useMemo(
    () => filterCatalogueProducts(PRODUCTS, filterState),
    [filterState]
  );

  const categoryCounts = useMemo(
    () =>
      getCategoryCounts(PRODUCTS, {
        searchQuery,
        material: materialFilter,
        colour: colourFilter,
        style: styleFilter,
      }),
    [searchQuery, materialFilter, colourFilter, styleFilter]
  );

  const { materials, colours, styles } = useMemo(
    () => getAttributeFilterOptions(PRODUCTS, filterState),
    [filterState]
  );

  const totalInScope = useMemo(() => {
    if (effectiveCategory === 'all') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === effectiveCategory).length;
  }, [effectiveCategory]);

  const activeAttributeCount = useMemo(
    () =>
      (materialFilter !== 'all' ? 1 : 0) +
      (colourFilter !== 'all' ? 1 : 0) +
      (styleFilter !== 'all' ? 1 : 0),
    [materialFilter, colourFilter, styleFilter]
  );

  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];

    if (searchQuery.trim().length > 0) {
      chips.push({
        key: 'search',
        label: `Search: “${searchQuery.trim()}”`,
        onClear: () => onSearchQueryChange(''),
      });
    }
    if (materialFilter !== 'all') {
      const opt = MATERIAL_OPTIONS.find((item) => item.value === materialFilter);
      chips.push({
        key: 'material',
        label: opt ? opt.label : materialFilter,
        onClear: () => onMaterialFilterChange('all'),
      });
    }
    if (colourFilter !== 'all') {
      const opt = COLOUR_OPTIONS.find((item) => item.value === colourFilter);
      chips.push({
        key: 'colour',
        label: opt ? opt.label : colourFilter,
        onClear: () => onColourFilterChange('all'),
      });
    }
    if (styleFilter !== 'all') {
      const opt = STYLE_OPTIONS.find((item) => item.value === styleFilter);
      chips.push({
        key: 'style',
        label: opt ? opt.label : styleFilter,
        onClear: () => onStyleFilterChange('all'),
      });
    }

    return chips;
  }, [
    searchQuery,
    materialFilter,
    colourFilter,
    styleFilter,
    onSearchQueryChange,
    onMaterialFilterChange,
    onColourFilterChange,
    onStyleFilterChange,
  ]);

  const hasActiveFilters =
    (!roomMode && activeCategory !== 'all') || activeFilterChips.length > 0;

  const handleCategoryTabClick = (
    e: MouseEvent<HTMLAnchorElement>,
    value: Category | 'all'
  ) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    onCategoryChange(value);
  };

  // On category pages with odd unfiltered counts (3 or 5), elevate piece #1
  // as a full-width editorial spotlight so the 2-column grid stays balanced.
  const showRoomLeadSpotlight =
    Boolean(roomMode) &&
    gridDensity === 'two' &&
    activeFilterChips.length === 0 &&
    filteredProducts.length >= 3 &&
    filteredProducts.length % 2 === 1;

  const leadProduct = showRoomLeadSpotlight ? filteredProducts[0] : null;
  const gridProducts = showRoomLeadSpotlight
    ? filteredProducts.slice(1)
    : filteredProducts;

  const roomMeta = roomMode ? ROOM_METADATA[roomMode] : null;

  return (
    <div className="flex flex-col bg-light-surface">
      {roomMode && roomMeta ? (
        /* Muuto / BoConcept Editorial Category Introduction */
        <section className="bg-light-surface">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-8 md:pt-16 md:pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7 flex flex-col gap-3">
                <span className="font-label text-[11px] md:text-[12px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                  {roomMeta.subtitle}
                </span>
                <h1 className="font-display text-[40px] leading-[48px] sm:text-[50px] sm:leading-[58px] lg:text-[62px] lg:leading-[70px] tracking-[-0.6px] font-normal text-charcoal">
                  {roomMode}
                </h1>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4 lg:pb-1.5">
                <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-light-on-surface-variant max-w-[46ch] text-pretty">
                  {roomMeta.description}
                </p>
                <span className="font-mono text-[11px] leading-4 tracking-[0.5px] uppercase text-light-on-surface-variant/80 tabular-nums">
                  {totalInScope} Curated {totalInScope === 1 ? 'Piece' : 'Pieces'} · Made to order
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-[1440px] mx-auto px-0 sm:px-6 md:px-12">
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[600px] overflow-hidden bg-light-surface-container-low">
              <ResilientImage
                src={roomMeta.heroImage}
                alt={roomMeta.heroAlt}
                fallbackLabel={roomMode}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>
      ) : (
        /* Collection Index Header: High-Contrast Editorial Split */
        <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px] lg:min-h-[460px] bg-charcoal text-off-white border-b border-sand-beige/25 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-12 lg:p-16">
            <span className="font-label text-[12px] leading-4 font-medium uppercase tracking-[0.9px] text-sand-beige">
              Digital Product Catalogue
            </span>

            <div className="flex flex-col gap-4 py-6">
              <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] tracking-[-0.5px] font-normal text-off-white">
                Our Collection
              </h1>
              <p className="font-body text-[16px] leading-[26px] tracking-[0.1px] text-warm-ivory/80 max-w-xl text-pretty">
                An architectural index of NESTORA furniture and interior objects. Each piece is crafted to order in solid European timbers, natural stone, and tactile textiles.
              </p>
            </div>

            <span className="font-mono text-[12px] leading-[18px] tracking-[0.4px] text-warm-ivory/65 tabular-nums">
              {PRODUCTS.length} CURATED PIECES · MADE TO ORDER
            </span>
          </div>

          <div className="lg:col-span-6 min-h-[300px] lg:min-h-[460px] overflow-hidden bg-light-surface-container">
            <ResilientImage
              src={HERO_LIVING_ROOM_IMAGE}
              alt="NESTORA contemporary living room furniture collection with low linen sofa, honed travertine coffee table, and solid walnut sideboard"
              fallbackLabel="Our Collection"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </section>
      )}

      {roomMode ? (
        /* Category Page: Ultra-Clean Single-Row Search & Collapsible Filter Bar */
        <section className="pt-8 md:pt-10 bg-light-surface">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="pb-5 border-b border-charcoal/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Simple Underlined Search */}
              <form
                role="search"
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center w-full sm:max-w-[340px] border-b border-charcoal/25 focus-within:border-charcoal transition-colors duration-200"
              >
                <Search
                  className="w-[15px] h-[15px] text-charcoal/55 mr-2.5 shrink-0 pointer-events-none"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape' && searchQuery) {
                      e.preventDefault();
                      onSearchQueryChange('');
                    }
                  }}
                  aria-label={`Search ${roomMode}`}
                  placeholder={`Search ${roomMode.toLowerCase()}...`}
                  className="w-full py-2 pr-2 bg-transparent border-0 font-body text-[14px] leading-[22px] text-charcoal placeholder:text-light-on-surface-variant/60 focus:ring-0 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchQueryChange('')}
                    aria-label="Clear search query"
                    className="p-1 text-charcoal/55 hover:text-charcoal transition-colors shrink-0"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                )}
              </form>

              {/* Quiet Controls: Count, Filter Toggle, View Switch */}
              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-5 md:gap-7">
                <p
                  aria-live="polite"
                  className="font-mono text-[11px] tracking-[0.45px] uppercase text-light-on-surface-variant tabular-nums"
                >
                  {filteredProducts.length === totalInScope
                    ? `${filteredProducts.length} ${filteredProducts.length === 1 ? 'Piece' : 'Pieces'}`
                    : `${filteredProducts.length} of ${totalInScope}`}
                </p>

                <button
                  type="button"
                  onClick={() => setFiltersExpanded((prev) => !prev)}
                  aria-expanded={filtersExpanded}
                  aria-controls="room-filter-panel"
                  className={`inline-flex items-center gap-2 py-1 font-label text-[11.5px] leading-4 uppercase tracking-[0.8px] transition-colors whitespace-nowrap shrink-0 border-b ${
                    filtersExpanded || activeAttributeCount > 0
                      ? 'border-charcoal text-charcoal font-medium'
                      : 'border-transparent text-light-on-surface-variant hover:text-charcoal'
                  }`}
                >
                  <SlidersHorizontal
                    className="w-3.5 h-3.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>
                    Filter{activeAttributeCount > 0 ? ` (${activeAttributeCount})` : ''}
                  </span>
                </button>

                <div
                  role="group"
                  aria-label="Catalogue grid view"
                  className="hidden lg:flex items-center gap-1"
                >
                  <button
                    type="button"
                    onClick={() => setGridDensity('two')}
                    aria-pressed={gridDensity === 'two'}
                    aria-label="Large two-column view"
                    className={`inline-flex items-center gap-1.5 px-2 py-1 font-label text-[11px] uppercase tracking-[0.7px] transition-colors whitespace-nowrap shrink-0 ${
                      gridDensity === 'two'
                        ? 'text-charcoal font-medium'
                        : 'text-light-on-surface-variant/60 hover:text-charcoal'
                    }`}
                  >
                    <Rows2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    <span>Large</span>
                  </button>
                  <span className="text-charcoal/20" aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => setGridDensity('three')}
                    aria-pressed={gridDensity === 'three'}
                    aria-label="Three-column grid view"
                    className={`inline-flex items-center gap-1.5 px-2 py-1 font-label text-[11px] uppercase tracking-[0.7px] transition-colors whitespace-nowrap shrink-0 ${
                      gridDensity === 'three'
                        ? 'text-charcoal font-medium'
                        : 'text-light-on-surface-variant/60 hover:text-charcoal'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    <span>Grid</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Expandable Minimal Filter Strip */}
            {filtersExpanded && (
              <div
                id="room-filter-panel"
                className="py-5 border-b border-charcoal/12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-5 items-end animate-modal-in"
              >
                <div className="lg:col-span-3">
                  <select
                    value={materialFilter}
                    onChange={(e) => onMaterialFilterChange(e.target.value)}
                    aria-label="Filter by material"
                    className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                      materialFilter !== 'all'
                        ? 'border-charcoal text-charcoal font-medium'
                        : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                    }`}
                  >
                    <option value="all">Material: All</option>
                    {materials.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.count === 0 && materialFilter !== opt.value}
                      >
                        {opt.label} ({opt.count})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <select
                    value={colourFilter}
                    onChange={(e) => onColourFilterChange(e.target.value)}
                    aria-label="Filter by colour"
                    className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                      colourFilter !== 'all'
                        ? 'border-charcoal text-charcoal font-medium'
                        : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                    }`}
                  >
                    <option value="all">Colour: All</option>
                    {colours.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.count === 0 && colourFilter !== opt.value}
                      >
                        {opt.label} ({opt.count})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <select
                    value={styleFilter}
                    onChange={(e) => onStyleFilterChange(e.target.value)}
                    aria-label="Filter by design style"
                    className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                      styleFilter !== 'all'
                        ? 'border-charcoal text-charcoal font-medium'
                        : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                    }`}
                  >
                    <option value="all">Style: All</option>
                    {styles.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.count === 0 && styleFilter !== opt.value}
                      >
                        {opt.label} ({opt.count})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3 flex sm:col-span-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={onResetFilters}
                    disabled={!hasActiveFilters}
                    className={`font-label text-[11px] uppercase tracking-[0.8px] py-2 transition-colors whitespace-nowrap ${
                      hasActiveFilters
                        ? 'text-light-primary hover:text-charcoal underline underline-offset-4'
                        : 'text-light-on-surface-variant/40 cursor-default'
                    }`}
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Active Filter Summary Strip */}
            {activeFilterChips.length > 0 && (
              <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onClear}
                    className="inline-flex items-center gap-1.5 pb-0.5 border-b border-charcoal/30 hover:border-charcoal font-body text-[13px] text-charcoal transition-colors whitespace-nowrap"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3.5 h-3.5 text-charcoal/60" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="font-label text-[11px] uppercase tracking-[0.8px] text-light-primary hover:text-charcoal transition-colors whitespace-nowrap ml-auto sm:ml-2"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </section>
      ) : (
        /* Collection Page: Sticky Category Navigation & Search Bar */
        <section className="sticky top-20 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-charcoal/12">
          {/* Row 1: Editorial Underline Category Tabs */}
          <div className="border-b border-charcoal/10">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
              <nav
                aria-label="Catalogue categories"
                className="flex items-center gap-6 md:gap-9 overflow-x-auto no-scrollbar -mb-px"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = effectiveCategory === tab.value;
                  const count = categoryCounts[tab.value];
                  const href =
                    tab.value === 'all'
                      ? routeToPath({ page: 'collection', initialCategory: 'all' })
                      : routeToPath({ page: 'room', category: tab.value });

                  return (
                    <a
                      key={tab.value}
                      href={href}
                      onClick={(e) => handleCategoryTabClick(e, tab.value)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`group relative py-4 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 ${
                        isActive
                          ? 'border-charcoal text-charcoal'
                          : 'border-transparent text-light-on-surface-variant hover:text-charcoal hover:border-charcoal/30'
                      }`}
                    >
                      <span
                        className={`font-label text-[13px] md:text-[14px] leading-5 tracking-[0.2px] ${
                          isActive ? 'font-medium' : 'font-normal'
                        }`}
                      >
                        {tab.label}
                      </span>
                      <span
                        className={`font-mono text-[10px] leading-none tabular-nums -translate-y-1.5 transition-colors ${
                          isActive
                            ? 'text-light-primary font-medium'
                            : count === 0
                              ? 'text-light-on-surface-variant/40'
                              : 'text-light-on-surface-variant/75 group-hover:text-charcoal/80'
                        }`}
                      >
                        {count}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Row 2: Simple Underlined Search & Attribute Filters */}
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            <div className="lg:col-span-5">
              <form
                role="search"
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center w-full border-b border-charcoal/25 focus-within:border-charcoal transition-colors duration-200"
              >
                <Search
                  className="w-[16px] h-[16px] text-charcoal/60 mr-2.5 shrink-0 pointer-events-none"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchQueryChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape' && searchQuery) {
                      e.preventDefault();
                      onSearchQueryChange('');
                    }
                  }}
                  aria-label="Search furniture catalogue"
                  placeholder="Search pieces, materials, origin, or ref ID..."
                  className="w-full py-2 pr-2 bg-transparent border-0 font-body text-[14px] leading-[22px] text-charcoal placeholder:text-light-on-surface-variant/65 focus:ring-0 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchQueryChange('')}
                    aria-label="Clear search query"
                    className="p-1 text-charcoal/55 hover:text-charcoal transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                )}
              </form>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
              <select
                value={materialFilter}
                onChange={(e) => onMaterialFilterChange(e.target.value)}
                aria-label="Filter by material"
                className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                  materialFilter !== 'all'
                    ? 'border-charcoal text-charcoal font-medium'
                    : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                }`}
              >
                <option value="all">Material: All</option>
                {materials.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.count === 0 && materialFilter !== opt.value}
                  >
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>

              <select
                value={colourFilter}
                onChange={(e) => onColourFilterChange(e.target.value)}
                aria-label="Filter by colour"
                className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                  colourFilter !== 'all'
                    ? 'border-charcoal text-charcoal font-medium'
                    : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                }`}
              >
                <option value="all">Colour: All</option>
                {colours.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.count === 0 && colourFilter !== opt.value}
                  >
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>

              <select
                value={styleFilter}
                onChange={(e) => onStyleFilterChange(e.target.value)}
                aria-label="Filter by design style"
                className={`w-full py-2 pr-8 bg-transparent border-0 border-b font-body text-[13.5px] leading-[22px] focus:border-charcoal focus:outline-none transition-colors duration-200 cursor-pointer ${
                  styleFilter !== 'all'
                    ? 'border-charcoal text-charcoal font-medium'
                    : 'border-charcoal/25 text-light-on-surface-variant hover:text-charcoal'
                }`}
              >
                <option value="all">Style: All</option>
                {styles.map((opt) => (
                  <option
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.count === 0 && styleFilter !== opt.value}
                  >
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      )}

      {/* Gallery Product Grid */}
      <section className={roomMode ? 'py-14 md:py-20 lg:py-24 bg-light-surface' : 'py-12 md:py-16 bg-light-surface'}>
        <div className={`max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col ${roomMode ? 'gap-14 lg:gap-20' : 'gap-10'}`}>
          {/* Collection Page Result Meta + Active Filter Chips + Grid View Switch */}
          {!roomMode && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p
                  aria-live="polite"
                  className="font-mono text-[12px] tracking-[0.4px] uppercase text-light-on-surface-variant tabular-nums"
                >
                  {filteredProducts.length === totalInScope
                    ? `${filteredProducts.length} ${filteredProducts.length === 1 ? 'Piece' : 'Pieces'}`
                    : `Showing ${filteredProducts.length} of ${totalInScope} ${totalInScope === 1 ? 'Piece' : 'Pieces'}`}
                  {effectiveCategory !== 'all' ? ` · ${effectiveCategory}` : ''}
                </p>

                <div className="flex items-center gap-6">
                  <div
                    role="group"
                    aria-label="Catalogue grid view"
                    className="hidden lg:flex items-center gap-1 border-b border-charcoal/15 pb-1"
                  >
                    <button
                      type="button"
                      onClick={() => setGridDensity('three')}
                      aria-pressed={gridDensity === 'three'}
                      aria-label="Three-column grid view"
                      className={`inline-flex items-center gap-1.5 px-2 py-1 font-label text-[11px] uppercase tracking-[0.7px] transition-colors whitespace-nowrap shrink-0 ${
                        gridDensity === 'three'
                          ? 'text-charcoal font-medium'
                          : 'text-light-on-surface-variant/65 hover:text-charcoal'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                      <span>Grid</span>
                    </button>
                    <span className="text-charcoal/20" aria-hidden="true">/</span>
                    <button
                      type="button"
                      onClick={() => setGridDensity('two')}
                      aria-pressed={gridDensity === 'two'}
                      aria-label="Large two-column view"
                      className={`inline-flex items-center gap-1.5 px-2 py-1 font-label text-[11px] uppercase tracking-[0.7px] transition-colors whitespace-nowrap shrink-0 ${
                        gridDensity === 'two'
                          ? 'text-charcoal font-medium'
                          : 'text-light-on-surface-variant/65 hover:text-charcoal'
                      }`}
                    >
                      <Rows2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                      <span>Large</span>
                    </button>
                  </div>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="font-label text-[11px] leading-4 font-medium uppercase tracking-[0.8px] text-light-primary hover:text-charcoal underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              </div>

              {activeFilterChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-charcoal/10">
                  <span className="font-label text-[11px] uppercase tracking-[0.8px] text-light-on-surface-variant/70">
                    Active:
                  </span>
                  {activeFilterChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.onClear}
                      className="inline-flex items-center gap-1.5 pb-0.5 border-b border-charcoal/30 hover:border-charcoal font-body text-[13px] text-charcoal transition-colors whitespace-nowrap"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3.5 h-3.5 text-charcoal/60" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <>
              {leadProduct && (
                <ProductCard
                  product={leadProduct}
                  featured
                  priority
                  isSaved={savedIds.has(leadProduct.id)}
                  onSelect={onSelectProduct}
                  onToggleSave={onToggleSave}
                />
              )}

              <div
                className={`grid grid-cols-1 md:grid-cols-2 items-stretch ${
                  gridDensity === 'two'
                    ? roomMode
                      ? 'lg:grid-cols-2 gap-x-10 lg:gap-x-14 xl:gap-x-16 gap-y-16 lg:gap-y-24'
                      : 'lg:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 lg:gap-y-20'
                    : roomMode
                      ? 'lg:grid-cols-3 gap-x-8 xl:gap-x-12 gap-y-16 lg:gap-y-20'
                      : 'lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-14 lg:gap-y-16'
                }`}
              >
                {gridProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    large={gridDensity === 'two'}
                    priority={!leadProduct && index < (gridDensity === 'two' ? 2 : 3)}
                    isSaved={savedIds.has(product.id)}
                    onSelect={onSelectProduct}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="py-20 px-6 text-center border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center gap-5">
              <Package className="w-8 h-8 text-light-primary" strokeWidth={1.4} aria-hidden="true" />
              <div className="flex flex-col gap-2 max-w-md">
                <h2 className="font-headline text-[28px] leading-[36px] font-normal text-light-on-surface">
                  No Matching Pieces Found
                </h2>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {effectiveCategory !== 'all'
                    ? `No pieces in ${effectiveCategory} match your current search or filter selections.`
                    : 'Try clearing one of your material, colour, style, or search filters to view the catalogue.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-6 py-3 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] leading-5 font-medium uppercase tracking-[0.8px] hover:bg-charcoal transition-colors duration-200"
                >
                  Clear Filters
                </button>
                {effectiveCategory !== 'all' && (
                  <a
                    href={routeToPath({ page: 'collection', initialCategory: 'all' })}
                    onClick={(e) => handleCategoryTabClick(e, 'all')}
                    className="px-6 py-3 rounded-[2px] border border-charcoal/25 bg-light-surface text-charcoal font-label text-[12px] leading-5 font-medium uppercase tracking-[0.8px] hover:border-charcoal transition-colors duration-200"
                  >
                    Browse All Categories
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {onNavigate && (
        <FaqSection
          items={roomMode ? ROOM_FAQS[roomMode] : COLLECTION_FAQS}
          onNavigate={onNavigate}
          surface="linen"
        />
      )}
    </div>
  );
}
