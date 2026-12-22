import { X, Plus, Minus, Trash2, Bookmark } from 'lucide-react';
import { formatCurrency, PRODUCTS, type ShortlistItem } from '../data/catalogue';
import { routeToPath } from '../utils/seo';
import { ResilientImage } from './ResilientImage';

interface ShortlistDrawerProps {
  open: boolean;
  items: ShortlistItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
  onSelectProduct: (productId: string) => void;
  onRequestScheduleQuote: () => void;
}

export function ShortlistDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
  onSelectProduct,
  onRequestScheduleQuote,
}: ShortlistDrawerProps) {
  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is ShortlistItem & { product: (typeof PRODUCTS)[number] } => entry !== null);

  const estimatedSubtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project Shortlist"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/50 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <aside className="relative w-full max-w-md bg-light-surface border-l border-light-outline-variant h-full flex flex-col animate-drawer-in">
        <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[22px] leading-[28px] text-light-on-surface">
              Project Shortlist
            </h2>
            <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
              {detailedItems.length} {detailedItems.length === 1 ? 'saved piece' : 'saved pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="w-10 h-10 rounded-[2px] flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <Bookmark className="w-8 h-8 text-light-primary" strokeWidth={1.4} />
              <h3 className="font-headline text-[22px] leading-[30px] text-light-on-surface">
                Your shortlist is empty
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-xs">
                Save furniture pieces and finish pairings as you browse to request a consolidated project quote.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant">
              {detailedItems.map(({ product, finish, quantity }) => {
                const matchedFinish = product.finishes.find((f) => f.name === finish);
                const thumbSrc = matchedFinish?.image ?? product.image;
                return (
                  <li key={product.id} className="py-5 first:pt-0 flex gap-4">
                    <a
                      href={routeToPath({ page: 'product', productId: product.id })}
                      onClick={(e) => {
                        if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          onSelectProduct(product.id);
                          onClose();
                        }
                      }}
                      className="relative w-24 aspect-[4/3] overflow-hidden border border-light-outline-variant bg-light-surface-container-low shrink-0"
                    >
                      <ResilientImage
                        src={thumbSrc}
                        alt={`${product.imageAlt} — ${finish} finish`}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover"
                      />
                    </a>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={routeToPath({ page: 'product', productId: product.id })}
                          onClick={(e) => {
                            if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                              e.preventDefault();
                              onSelectProduct(product.id);
                              onClose();
                            }
                          }}
                          className="text-left font-headline text-[17px] leading-[22px] text-light-on-surface hover:text-light-primary transition-colors truncate"
                        >
                          {product.name}
                        </a>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-light-on-surface-variant hover:text-light-error transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="font-mono text-[11px] text-light-on-surface-variant mt-0.5">
                        {product.refId}
                      </p>
                      <p className="font-body text-[12px] text-light-on-surface-variant truncate">
                        {finish}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="inline-flex items-center border border-light-outline-variant rounded-[2px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.8} />
                        </button>
                        <span className="px-2.5 font-mono text-[12px] tabular-nums text-light-on-surface">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.8} />
                        </button>
                      </div>

                      <span className="font-body text-[14px] font-medium text-light-on-surface tabular-nums">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
                );
              })}
            </ul>
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="px-6 py-5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-label text-[12px] uppercase tracking-[0.8px] text-light-on-surface-variant">
                Estimated Total
              </span>
              <span className="font-display text-[24px] leading-[30px] text-light-on-surface tabular-nums">
                {formatCurrency(estimatedSubtotal)}
              </span>
            </div>
            <p className="font-body text-[12px] text-light-on-surface-variant">
              Excludes white-glove delivery and applicable trade discounts.
            </p>
            <button
              type="button"
              onClick={onRequestScheduleQuote}
              className="w-full px-6 py-3.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] leading-5 font-medium uppercase tracking-[0.8px] hover:bg-charcoal transition-colors"
            >
              Request Project Quote
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="font-label text-[11px] uppercase tracking-[0.8px] text-light-on-surface-variant hover:text-light-error transition-colors self-center"
            >
              Clear Shortlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
