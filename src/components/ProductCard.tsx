import type { MouseEvent } from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { Product } from '../data/catalogue';
import { routeToPath } from '../utils/seo';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onSelect: (productId: string) => void;
  onToggleSave: (product: Product) => void;
  priority?: boolean;
  headingLevel?: 'h2' | 'h3';
  large?: boolean;
  featured?: boolean;
}

export function ProductCard({
  product,
  isSaved,
  onSelect,
  onToggleSave,
  priority = false,
  headingLevel = 'h2',
  large = false,
  featured = false,
}: ProductCardProps) {
  const HeadingTag = headingLevel;
  const productHref = routeToPath({ page: 'product', productId: product.id });

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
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
    onSelect(product.id);
  };

  if (featured) {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-14 lg:pb-20 border-b border-charcoal/12">
        <div className="relative lg:col-span-7 xl:col-span-8 w-full aspect-[4/3] lg:aspect-[16/10] overflow-hidden bg-light-surface-container-low">
          <a
            href={productHref}
            onClick={handleLinkClick}
            aria-label={`View ${product.name}`}
            className="block w-full h-full overflow-hidden focus-visible:outline-offset-[-2px]"
          >
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              fallbackLabel={product.name}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority="auto"
              className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </a>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product);
            }}
            aria-label={
              isSaved
                ? `Remove ${product.name} from project list`
                : `Save ${product.name} to project list`
            }
            title={isSaved ? 'Saved to project list' : 'Save to project list'}
            className={`absolute top-4 right-4 w-9 h-9 rounded-[2px] flex items-center justify-center border transition-all duration-200 ${
              isSaved
                ? 'bg-charcoal border-charcoal text-off-white opacity-100'
                : 'bg-light-surface/90 backdrop-blur-sm border-charcoal/15 text-charcoal opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:border-charcoal hover:bg-light-surface'
            }`}
          >
            <Bookmark
              className="w-4 h-4"
              strokeWidth={1.6}
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between gap-8 h-full py-1 lg:py-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-label text-[11px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                Featured · {product.category}
              </span>
              <span className="font-mono text-[11px] leading-4 tracking-[0.45px] text-light-on-surface-variant tabular-nums">
                {product.refId}
              </span>
            </div>

            <a
              href={productHref}
              onClick={handleLinkClick}
              className="text-left w-fit"
            >
              <HeadingTag className="font-display text-[30px] leading-[38px] md:text-[36px] md:leading-[44px] font-normal text-charcoal group-hover:text-light-primary transition-colors duration-200 text-balance">
                {product.name}
              </HeadingTag>
            </a>

            <p className="font-body text-[15px] leading-[25px] text-light-on-surface-variant max-w-[42ch] text-pretty">
              {product.shortDescription}
            </p>

            <p className="font-body text-[12.5px] text-light-on-surface-variant/85">
              {product.origin} · {product.leadTime}
            </p>
          </div>

          <div className="pt-5 border-t border-charcoal/12 flex items-center justify-between gap-4">
            {product.finishes.length > 1 ? (
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  {product.finishes.map((finish) => (
                    <span
                      key={finish.name}
                      title={finish.name}
                      className="w-3 h-3 rounded-full border border-charcoal/25"
                      style={{ backgroundColor: finish.swatch }}
                    />
                  ))}
                </div>
                <span className="font-body text-[12.5px] text-light-on-surface-variant truncate">
                  {product.finishes.length} finishes
                </span>
              </div>
            ) : (
              <span className="font-body text-[12.5px] text-light-on-surface-variant truncate">
                {product.finishes[0].name}
              </span>
            )}

            <a
              href={productHref}
              onClick={handleLinkClick}
              className="inline-flex items-center gap-2 font-label text-[11.5px] leading-4 tracking-[0.85px] uppercase font-medium text-charcoal group-hover:text-light-primary transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Explore</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-charcoal/70 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full">
      {/* Large gallery photograph frame */}
      <div
        className={`relative w-full overflow-hidden bg-light-surface-container-low ${
          large ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <a
          href={productHref}
          onClick={handleLinkClick}
          aria-label={`View ${product.name}`}
          className="block w-full h-full overflow-hidden focus-visible:outline-offset-[-2px]"
        >
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority="auto"
            className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </a>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product);
          }}
          aria-label={
            isSaved
              ? `Remove ${product.name} from project list`
              : `Save ${product.name} to project list`
          }
          title={isSaved ? 'Saved to project list' : 'Save to project list'}
          className={`absolute top-4 right-4 w-9 h-9 rounded-[2px] flex items-center justify-center border transition-all duration-200 ${
            isSaved
              ? 'bg-charcoal border-charcoal text-off-white opacity-100'
              : 'bg-light-surface/90 backdrop-blur-sm border-charcoal/15 text-charcoal opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:border-charcoal hover:bg-light-surface'
          }`}
        >
          <Bookmark
            className="w-4 h-4"
            strokeWidth={1.6}
            fill={isSaved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Muuto-inspired quiet editorial caption */}
      <div className={`flex flex-col flex-1 justify-between gap-4 ${large ? 'pt-5 pb-1' : 'pt-4 pb-1'}`}>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-label text-[11px] leading-4 font-medium uppercase tracking-[0.9px] text-light-primary">
              {product.category}
            </span>
            <span className="font-mono text-[11px] leading-4 tracking-[0.45px] text-light-on-surface-variant tabular-nums">
              {product.refId}
            </span>
          </div>

          <a
            href={productHref}
            onClick={handleLinkClick}
            className="text-left w-fit"
          >
            <HeadingTag
              className={`font-display font-normal text-charcoal group-hover:text-light-primary transition-colors duration-200 ${
                large
                  ? 'text-[25px] leading-[33px] md:text-[28px] md:leading-[36px]'
                  : 'text-[21px] leading-[28px] md:text-[23px] md:leading-[30px]'
              }`}
            >
              {product.name}
            </HeadingTag>
          </a>

          <p className={`font-body text-light-on-surface-variant max-w-[48ch] ${large ? 'text-[14px] leading-[22px]' : 'text-[13.5px] leading-[21px]'}`}>
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3.5 border-t border-charcoal/12 flex items-center justify-between gap-3">
          {product.finishes.length > 1 ? (
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                {product.finishes.map((finish) => (
                  <span
                    key={finish.name}
                    title={finish.name}
                    className="w-2.5 h-2.5 rounded-full border border-charcoal/25"
                    style={{ backgroundColor: finish.swatch }}
                  />
                ))}
              </div>
              <span className="font-body text-[12px] text-light-on-surface-variant truncate">
                {product.finishes.length} finishes
              </span>
            </div>
          ) : (
            <span className="font-body text-[12px] text-light-on-surface-variant truncate">
              {product.finishes[0].name}
            </span>
          )}

          <a
            href={productHref}
            onClick={handleLinkClick}
            className="inline-flex items-center gap-1.5 font-label text-[11px] leading-4 tracking-[0.8px] uppercase font-medium text-charcoal group-hover:text-light-primary transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Explore</span>
            <ArrowRight
              className="w-3.5 h-3.5 text-charcoal/70 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
