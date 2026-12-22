import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Maximize2, X } from 'lucide-react';
import { formatCurrency, PRODUCTS, type AppRoute, type Product } from '../data/catalogue';
import { ResilientImage } from './ResilientImage';
import { ProductCard } from './ProductCard';
import { AppLink } from './AppLink';
import { FaqSection } from './FaqSection';
import { buildProductFaqs } from '../data/faqs';

interface ProductDetailViewProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (product: Product, finish: string) => void;
  onNavigate: (route: AppRoute) => void;
  onRequestQuote: (product: Product, finish: string) => void;
  savedIds: Set<string>;
}

export function ProductDetailView({
  product,
  isSaved,
  onToggleSave,
  onNavigate,
  onRequestQuote,
  savedIds,
}: ProductDetailViewProps) {
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedFinishIndex(0);
    setLightboxOpen(false);

    const extraImages = product.finishes
      .map((finish) => finish.image)
      .filter((src): src is string => Boolean(src) && src !== product.finishes[0]?.image);

    if (extraImages.length === 0) return;

    const preload = () => {
      extraImages.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(preload, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timerId = window.setTimeout(preload, 1200);
    return () => window.clearTimeout(timerId);
  }, [product]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const selectedFinish = product.finishes[selectedFinishIndex] ?? product.finishes[0];
  const activeImageSrc = selectedFinish.image ?? product.image;
  const hasMultipleImages = product.finishes.some((finish) => Boolean(finish.image));

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        p.materials.some((mat) => product.materials.includes(mat)))
  ).slice(0, 3);

  return (
    <div className="flex flex-col bg-light-surface">
      {/* Quiet Breadcrumb & Return Strip */}
      <div className="border-b border-charcoal/10 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-body text-[12px] leading-[18px] text-light-on-surface-variant"
          >
            <AppLink
              route={{ page: 'collection', initialCategory: 'all' }}
              onNavigate={onNavigate}
              className="hover:text-charcoal transition-colors"
            >
              Our Collection
            </AppLink>
            <span aria-hidden="true" className="text-charcoal/30">/</span>
            <AppLink
              route={{ page: 'room', category: product.category }}
              onNavigate={onNavigate}
              className="hover:text-charcoal transition-colors"
            >
              {product.category}
            </AppLink>
            <span aria-hidden="true" className="text-charcoal/30">/</span>
            <span className="text-charcoal">{product.name}</span>
          </nav>

          <AppLink
            route={{ page: 'room', category: product.category }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 font-label text-[11px] leading-4 font-medium uppercase tracking-[0.85px] text-light-primary hover:text-charcoal transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            <span>Back to {product.category}</span>
          </AppLink>
        </div>
      </div>

      {/* Primary Gallery Showcase + Calm Editorial Summary (Herman Miller / Muuto inspired) */}
      <section className="max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          {/* Left: Prominent Unobstructed Lifestyle Photography */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low group">
              <ResilientImage
                key={activeImageSrc}
                src={activeImageSrc}
                alt={`${product.imageAlt} — ${selectedFinish.name} finish`}
                fallbackLabel={product.name}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center animate-modal-in transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-[2px] bg-light-surface/92 backdrop-blur-sm border border-charcoal/15 font-label text-[11px] uppercase tracking-[0.8px] text-charcoal hover:bg-light-surface hover:border-charcoal transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>Inspect</span>
              </button>
            </div>

            {/* Quiet Image Caption Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-3 h-3 rounded-full border border-charcoal/25 shrink-0"
                  style={{ backgroundColor: selectedFinish.swatch }}
                  aria-hidden="true"
                />
                <span className="font-body text-[13px] text-light-on-surface-variant truncate">
                  Shown in <span className="text-charcoal">{selectedFinish.name}</span>
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.5px] text-light-on-surface-variant tabular-nums">
                {product.refId}
              </span>
            </div>

            {/* Interactive Photographed Finish Plates */}
            {hasMultipleImages && (
              <div
                aria-label="Finish photography gallery"
                className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-3 border-t border-charcoal/10"
              >
                {product.finishes.map((finish, idx) => {
                  const thumbSrc = finish.image ?? product.image;
                  const active = idx === selectedFinishIndex;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinishIndex(idx)}
                      aria-pressed={active}
                      className="group/thumb text-left flex flex-col gap-1.5"
                    >
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low border transition-colors ${
                          active
                            ? 'border-charcoal'
                            : 'border-transparent hover:border-charcoal/35 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={thumbSrc}
                          alt={`${product.name} in ${finish.name}`}
                          fallbackLabel={finish.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <span
                        className={`font-body text-[11.5px] leading-4 truncate transition-colors ${
                          active ? 'text-charcoal font-medium' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {finish.name.split('/')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Calm Editorial Identity, Finishes & Enquiry Rail */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 flex flex-col gap-8">
            <div className="flex flex-col gap-3 pb-7 border-b border-charcoal/12">
              <div className="flex items-center justify-between gap-4">
                <AppLink
                  route={{ page: 'room', category: product.category }}
                  onNavigate={onNavigate}
                  className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary hover:text-charcoal transition-colors"
                >
                  {product.category}
                </AppLink>
                <span className="font-mono text-[11.5px] tracking-[0.45px] text-light-on-surface-variant tabular-nums">
                  {product.refId}
                </span>
              </div>

              <h1 className="font-display text-[34px] leading-[42px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-charcoal text-balance">
                {product.name}
              </h1>

              <p className="font-body text-[15px] leading-[25px] text-light-on-surface-variant pt-1 text-pretty">
                {product.shortDescription}
              </p>
            </div>

            {/* Available Finishes (Quiet Swatch Rail) */}
            <div className="flex flex-col gap-3.5 pb-7 border-b border-charcoal/12">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-charcoal">
                  {product.finishes.length > 1 ? 'Available Finishes' : 'Standard Finish'}
                </span>
                <span className="font-body text-[12px] text-light-on-surface-variant">
                  {selectedFinish.note}
                </span>
              </div>

              {product.finishes.length > 1 ? (
                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                  {product.finishes.map((finish, idx) => {
                    const active = idx === selectedFinishIndex;
                    return (
                      <button
                        key={finish.name}
                        type="button"
                        onClick={() => setSelectedFinishIndex(idx)}
                        aria-pressed={active}
                        aria-label={`Select ${finish.name} finish`}
                        title={finish.name}
                        className={`w-9 h-9 rounded-full p-[3px] border transition-colors ${
                          active
                            ? 'border-charcoal'
                            : 'border-charcoal/20 hover:border-charcoal/60'
                        }`}
                      >
                        <span
                          className="block w-full h-full rounded-full border border-charcoal/15"
                          style={{ backgroundColor: finish.swatch }}
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 rounded-full border border-charcoal/25 shrink-0"
                    style={{ backgroundColor: selectedFinish.swatch }}
                    aria-hidden="true"
                  />
                  <span className="font-body text-[14px] text-charcoal">
                    {selectedFinish.name}
                  </span>
                </div>
              )}

              {product.finishes.length > 1 && (
                <p className="font-body text-[13.5px] text-charcoal">
                  {selectedFinish.name}
                </p>
              )}
            </div>

            {/* Key Dimensions & Reference Guide */}
            <dl className="grid grid-cols-1 gap-4 pb-7 border-b border-charcoal/12 text-[14px]">
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant">
                  Dimensions
                </dt>
                <dd className="text-charcoal tabular-nums">{product.dimensions}</dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant">
                    Origin
                  </dt>
                  <dd className="text-charcoal">{product.origin}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant">
                    Lead Time
                  </dt>
                  <dd className="text-charcoal">{product.leadTime}</dd>
                </div>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant">
                  Guide Price
                </dt>
                <dd className="text-charcoal tabular-nums">
                  From {formatCurrency(product.price)}{' '}
                  <span className="text-[12px] text-light-on-surface-variant">
                    · Trade pricing available on enquiry
                  </span>
                </dd>
              </div>
            </dl>

            {/* Studio Enquiry Actions (Non-Ecommerce) */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onRequestQuote(product, selectedFinish.name)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-[2px] bg-charcoal text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-light-primary transition-colors duration-200"
              >
                <span>Enquire About This Product</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleSave(product, selectedFinish.name)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] border font-label text-[11.5px] leading-4 font-medium uppercase tracking-[0.8px] transition-colors duration-200 whitespace-nowrap ${
                    isSaved
                      ? 'border-charcoal bg-light-surface-container-low text-charcoal'
                      : 'border-charcoal/20 bg-light-surface text-charcoal hover:border-charcoal'
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    strokeWidth={1.6}
                    fill={isSaved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved to Shortlist' : 'Save to Shortlist'}</span>
                </button>

                <AppLink
                  route={{
                    page: 'contact',
                    prefillSubject: `${product.name} (${product.refId})`,
                    prefillNotes: `I would like more information about the ${product.name} (${product.refId}) in ${selectedFinish.name}.`,
                  }}
                  onNavigate={onNavigate}
                  className="px-4 py-3 rounded-[2px] border border-charcoal/20 bg-light-surface font-label text-[11.5px] leading-4 font-medium uppercase tracking-[0.8px] text-light-on-surface-variant hover:border-charcoal hover:text-charcoal transition-colors whitespace-nowrap"
                >
                  Contact Studio
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organised Design Story & Specification Sheet */}
      <section className="py-16 md:py-24 bg-light-surface-container-low border-t border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Design & Purpose */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Design Notes
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-normal text-charcoal">
                Design &amp; Purpose
              </h2>
            </div>

            <p className="font-body text-[15.5px] leading-[27px] text-light-on-surface-variant text-pretty">
              {product.fullDescription}
            </p>

            <dl className="pt-6 border-t border-charcoal/12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-6 text-[13.5px]">
              <div>
                <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant mb-1">
                  Category
                </dt>
                <dd className="text-charcoal">{product.category}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant mb-1">
                  Design Style
                </dt>
                <dd className="text-charcoal">{product.style}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase tracking-[0.9px] text-light-on-surface-variant mb-1">
                  Reference
                </dt>
                <dd className="font-mono text-[12.5px] text-charcoal tabular-nums">
                  {product.refId}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Structured Specifications Table */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Technical Profile
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-normal text-charcoal">
                Materials, Dimensions &amp; Finishes
              </h2>
            </div>

            <dl className="divide-y divide-charcoal/12 border-t border-b border-charcoal/12 text-[14.5px]">
              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Dimensions
                </dt>
                <dd className="sm:col-span-2 text-charcoal tabular-nums leading-[24px]">
                  {product.dimensions}
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Weight
                </dt>
                <dd className="sm:col-span-2 text-charcoal tabular-nums leading-[24px]">
                  {product.weight}
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Materials
                </dt>
                <dd className="sm:col-span-2 text-charcoal">
                  <ul className="space-y-1.5 leading-[24px]">
                    {product.materialsList.map((mat) => (
                      <li key={mat}>{mat}</li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  {product.finishes.length > 1 ? 'Finishes' : 'Finish'}
                </dt>
                <dd className="sm:col-span-2">
                  <ul className="space-y-2.5">
                    {product.finishes.map((finish) => (
                      <li key={finish.name} className="flex items-center gap-3 text-charcoal">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-charcoal/25 shrink-0"
                          style={{ backgroundColor: finish.swatch }}
                          aria-hidden="true"
                        />
                        <span className="text-[14.5px] leading-[22px]">
                          {finish.name}
                          <span className="text-light-on-surface-variant"> — {finish.note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Origin
                </dt>
                <dd className="sm:col-span-2 text-charcoal leading-[24px]">
                  {product.origin}
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Lead Time
                </dt>
                <dd className="sm:col-span-2 text-charcoal leading-[24px]">
                  {product.leadTime}
                </dd>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                <dt className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-on-surface-variant pt-0.5">
                  Care
                </dt>
                <dd className="sm:col-span-2 text-charcoal leading-[24px]">
                  {product.care}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <section className="py-16 md:py-24 bg-light-surface border-b border-charcoal/12">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
              <div>
                <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  Complementary Forms
                </span>
                <h2 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-normal text-charcoal mt-1">
                  Related Pieces
                </h2>
              </div>
              <AppLink
                route={{ page: 'collection', initialCategory: 'all' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 font-label text-[11.5px] uppercase tracking-[0.85px] font-medium text-light-primary hover:text-charcoal transition-colors whitespace-nowrap"
              >
                <span>Full Collection</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
              </AppLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-12 items-stretch">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  headingLevel="h3"
                  isSaved={savedIds.has(related.id)}
                  onSelect={(id) => onNavigate({ page: 'product', productId: id })}
                  onToggleSave={(p) => onToggleSave(p, p.finishes[0].name)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        kicker={`${product.name} · Specification Q&A`}
        items={buildProductFaqs(product)}
        onNavigate={onNavigate}
        surface="linen"
      />

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} enlarged view`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-charcoal/92 p-4 md:p-10 flex items-center justify-center animate-modal-in"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close enlarged image"
            className="absolute top-6 right-6 w-11 h-11 rounded-[2px] bg-off-white text-charcoal flex items-center justify-center hover:bg-warm-ivory transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[85vh] overflow-hidden border border-warm-ivory/20 bg-charcoal"
          >
            <div className="relative overflow-hidden flex items-center justify-center bg-charcoal">
              <ResilientImage
                key={activeImageSrc}
                src={activeImageSrc}
                alt={`${product.imageAlt} — ${selectedFinish.name} finish`}
                fallbackLabel={product.name}
                loading="eager"
                className="w-full h-full max-h-[78vh] object-contain mx-auto"
              />
            </div>
            <div className="px-6 py-3 flex items-center justify-between gap-4 text-warm-ivory/90 text-[13px] border-t border-warm-ivory/15">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-display text-[18px] truncate">{product.name}</span>
                <span className="hidden sm:inline-flex items-center gap-2 text-warm-ivory/75 text-[12px] shrink-0">
                  <span
                    className="w-3 h-3 rounded-full border border-off-white/40"
                    style={{ backgroundColor: selectedFinish.swatch }}
                    aria-hidden="true"
                  />
                  <span>{selectedFinish.name}</span>
                </span>
              </div>
              <span className="font-mono text-[12px] tracking-[0.4px] shrink-0 tabular-nums">
                {product.refId}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
