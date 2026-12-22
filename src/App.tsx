import { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import {
  PRODUCTS,
  type AppRoute,
  type Category,
  type Product,
  type SavedEnquiry,
  type ShortlistItem,
} from './data/catalogue';
import { JOURNAL_ARTICLES } from './data/journal';
import {
  ABOUT_FAQS,
  buildProductFaqs,
  COLLECTION_FAQS,
  CONTACT_FAQS,
  HOME_FAQS,
  ROOM_FAQS,
} from './data/faqs';
import { applyDocumentSeo, pathToRoute, routeToPath } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CollectionView } from './components/CollectionView';

const ProductDetailView = lazy(() =>
  import('./components/ProductDetailView').then((m) => ({ default: m.ProductDetailView }))
);
const HomeView = lazy(() =>
  import('./components/HomeView').then((m) => ({ default: m.HomeView }))
);
const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView }))
);
const ContactView = lazy(() =>
  import('./components/ContactView').then((m) => ({ default: m.ContactView }))
);
const BlogView = lazy(() =>
  import('./components/BlogView').then((m) => ({ default: m.BlogView }))
);
const ArticleDetailView = lazy(() =>
  import('./components/ArticleDetailView').then((m) => ({ default: m.ArticleDetailView }))
);
const ShortlistDrawer = lazy(() =>
  import('./components/ShortlistDrawer').then((m) => ({ default: m.ShortlistDrawer }))
);
const EnquiryModal = lazy(() =>
  import('./components/EnquiryModal').then((m) => ({ default: m.EnquiryModal }))
);

const SHORTLIST_STORAGE_KEY = 'nestora_shortlist_v1';
const ENQUIRIES_STORAGE_KEY = 'nestora_enquiries_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? pathToRoute(window.location.pathname)
      : { page: 'collection', initialCategory: 'all' }
  );

  // Catalogue filter state
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [colourFilter, setColourFilter] = useState('all');
  const [styleFilter, setStyleFilter] = useState('all');

  // Persisted client state
  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() =>
    loadFromStorage<ShortlistItem[]>(SHORTLIST_STORAGE_KEY, [])
  );
  const [enquiries, setEnquiries] = useState<SavedEnquiry[]>(() =>
    loadFromStorage<SavedEnquiry[]>(ENQUIRIES_STORAGE_KEY, [])
  );

  // Overlays
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [quoteModal, setQuoteModal] = useState<{
    open: boolean;
    subject: string;
    initialMessage: string;
  }>({ open: false, subject: '', initialMessage: '' });

  // Quiet feedback toast
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiries]);

  // Close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShortlistOpen(false);
        setQuoteModal((prev) => (prev.open ? { ...prev, open: false } : prev));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync browser Back/Forward with SEO-friendly URLs
  useEffect(() => {
    const onPopState = () => {
      setRoute(pathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title, meta description, canonical URL, OpenGraph, and JSON-LD per view
  useEffect(() => {
    let faqs;
    if (route.page === 'home') faqs = HOME_FAQS;
    else if (route.page === 'collection') faqs = COLLECTION_FAQS;
    else if (route.page === 'room') faqs = ROOM_FAQS[route.category];
    else if (route.page === 'product') {
      const p = PRODUCTS.find((item) => item.id === route.productId) ?? PRODUCTS[0];
      faqs = buildProductFaqs(p);
    }
    else if (route.page === 'about') faqs = ABOUT_FAQS;
    else if (route.page === 'contact') faqs = CONTACT_FAQS;
    applyDocumentSeo(route, faqs);
  }, [route]);

  const savedIds = useMemo(() => new Set(shortlist.map((item) => item.productId)), [shortlist]);
  const totalSavedCount = useMemo(
    () => shortlist.reduce((acc, item) => acc + item.quantity, 0),
    [shortlist]
  );

  const handleNavigate = useCallback((next: AppRoute) => {
    setRoute(next);
    if (next.page === 'collection' && next.initialCategory) {
      setActiveCategory(next.initialCategory);
    }
    const targetPath = routeToPath(next);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
    setMaterialFilter('all');
    setColourFilter('all');
    setStyleFilter('all');
  }, []);

  const handleToggleSave = useCallback(
    (product: Product, finishOverride?: string) => {
      const chosenFinish = finishOverride ?? product.finishes[0].name;
      setShortlist((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          showToast(`Removed ${product.name} from shortlist`);
          return prev.filter((item) => item.productId !== product.id);
        }
        showToast(`Saved ${product.name} to shortlist`);
        return [...prev, { productId: product.id, finish: chosenFinish, quantity: 1 }];
      });
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((productId: string, delta: number) => {
    setShortlist((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setShortlist((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const handleClearShortlist = useCallback(() => {
    setShortlist([]);
    showToast('Shortlist cleared');
  }, [showToast]);

  const handleRequestProductQuote = useCallback((product: Product, finish: string) => {
    setQuoteModal({
      open: true,
      subject: `${product.name} (${product.refId})`,
      initialMessage: `I would like to request a quote and current lead time for:\n- ${product.name} (${product.refId})\n- Preferred finish: ${finish}\n- Quantity: 1`,
    });
  }, []);

  const handleRequestScheduleQuote = useCallback(() => {
    const lines = shortlist
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return `- ${item.quantity} × ${product.name} (${product.refId}) — ${item.finish}`;
      })
      .filter(Boolean)
      .join('\n');

    setShortlistOpen(false);
    setQuoteModal({
      open: true,
      subject: `Project Schedule Quote (${shortlist.length} ${shortlist.length === 1 ? 'Piece' : 'Pieces'})`,
      initialMessage: `Please share trade/client pricing and estimated lead times for the following shortlist:\n${lines}`,
    });
  }, [shortlist]);

  const handleSubmitEnquiry = useCallback(
    (entry: Omit<SavedEnquiry, 'id' | 'submittedAt'>) => {
      const record: SavedEnquiry = {
        ...entry,
        id: `enq-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      };
      setEnquiries((prev) => [record, ...prev]);
      showToast('Enquiry sent to NESTORA Studio');
    },
    [showToast]
  );

  const selectedProduct =
    route.page === 'product'
      ? PRODUCTS.find((item) => item.id === route.productId) ?? PRODUCTS[0]
      : null;

  const selectedArticle =
    route.page === 'article'
      ? JOURNAL_ARTICLES.find((item) => item.id === route.articleId) ?? JOURNAL_ARTICLES[0]
      : null;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-light-surface-container-low text-light-on-surface font-body">
      <Header
        route={route}
        onNavigate={handleNavigate}
        quickSearchQuery={searchQuery}
        onQuickSearchChange={setSearchQuery}
        shortlistCount={totalSavedCount}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-light-surface-container-low">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] text-light-on-surface-variant">
                Loading…
              </span>
            </div>
          }
        >
          <div
            key={
              route.page === 'product'
                ? `product-${route.productId}`
                : route.page === 'article'
                  ? `article-${route.articleId}`
                  : route.page === 'room'
                    ? `room-${route.category}`
                    : route.page
            }
            className="animate-page-enter"
          >
          {route.page === 'home' && (
            <HomeView
              onNavigate={handleNavigate}
              savedIds={savedIds}
              onToggleSave={(p) => handleToggleSave(p)}
            />
          )}

          {route.page === 'collection' && (
            <CollectionView
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              materialFilter={materialFilter}
              onMaterialFilterChange={setMaterialFilter}
              colourFilter={colourFilter}
              onColourFilterChange={setColourFilter}
              styleFilter={styleFilter}
              onStyleFilterChange={setStyleFilter}
              onResetFilters={handleResetFilters}
              onSelectProduct={(id) => handleNavigate({ page: 'product', productId: id })}
              onNavigate={handleNavigate}
              savedIds={savedIds}
              onToggleSave={(p) => handleToggleSave(p)}
            />
          )}

          {route.page === 'room' && (
            <CollectionView
              roomMode={route.category}
              activeCategory={route.category}
              onCategoryChange={(cat) => {
                if (cat === 'all') handleNavigate({ page: 'collection', initialCategory: 'all' });
                else handleNavigate({ page: 'room', category: cat });
              }}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              materialFilter={materialFilter}
              onMaterialFilterChange={setMaterialFilter}
              colourFilter={colourFilter}
              onColourFilterChange={setColourFilter}
              styleFilter={styleFilter}
              onStyleFilterChange={setStyleFilter}
              onResetFilters={() => {
                setSearchQuery('');
                setMaterialFilter('all');
                setColourFilter('all');
                setStyleFilter('all');
              }}
              onSelectProduct={(id) => handleNavigate({ page: 'product', productId: id })}
              onNavigate={handleNavigate}
              savedIds={savedIds}
              onToggleSave={(p) => handleToggleSave(p)}
            />
          )}

          {route.page === 'product' && selectedProduct && (
            <ProductDetailView
              product={selectedProduct}
              isSaved={savedIds.has(selectedProduct.id)}
              onToggleSave={handleToggleSave}
              onNavigate={handleNavigate}
              onRequestQuote={handleRequestProductQuote}
              savedIds={savedIds}
            />
          )}

          {route.page === 'about' && <AboutView onNavigate={handleNavigate} />}

          {route.page === 'blog' && (
            <BlogView
              onSelectArticle={(articleId) => handleNavigate({ page: 'article', articleId })}
              onNavigate={handleNavigate}
            />
          )}

          {route.page === 'article' && selectedArticle && (
            <ArticleDetailView
              article={selectedArticle}
              onNavigate={handleNavigate}
              onSelectArticle={(articleId) => handleNavigate({ page: 'article', articleId })}
            />
          )}

          {route.page === 'contact' && (
            <ContactView
              prefillSubject={route.prefillSubject}
              prefillNotes={route.prefillNotes}
              enquiries={enquiries}
              onSubmitEnquiry={handleSubmitEnquiry}
              onNavigate={handleNavigate}
            />
          )}
          </div>
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />

      <Suspense fallback={null}>
        {shortlistOpen && (
          <ShortlistDrawer
            open={shortlistOpen}
            items={shortlist}
            onClose={() => setShortlistOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearAll={handleClearShortlist}
            onSelectProduct={(id) => handleNavigate({ page: 'product', productId: id })}
            onRequestScheduleQuote={handleRequestScheduleQuote}
          />
        )}

        {quoteModal.open && (
          <EnquiryModal
            key={quoteModal.subject + '-open'}
            open={quoteModal.open}
            subject={quoteModal.subject}
            initialMessage={quoteModal.initialMessage}
            onClose={() => setQuoteModal((prev) => ({ ...prev, open: false }))}
            onSubmitEnquiry={handleSubmitEnquiry}
          />
        )}
      </Suspense>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-charcoal text-off-white border border-warm-ivory/20 font-body text-[13px] leading-5 tracking-[0.2px] shadow-md animate-modal-in whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
