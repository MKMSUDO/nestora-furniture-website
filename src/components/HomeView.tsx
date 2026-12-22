import { ArrowRight, Bookmark } from 'lucide-react';
import {
  CATEGORIES,
  HOME_HERO_IMAGE,
  PRODUCTS,
  ROOM_METADATA,
  type AppRoute,
  type Category,
  type Product,
} from '../data/catalogue';
import { JOURNAL_ARTICLES } from '../data/journal';
import { HOME_FAQS } from '../data/faqs';
import { routeToPath } from '../utils/seo';
import { ResilientImage } from './ResilientImage';
import { ProductCard } from './ProductCard';
import { AppLink } from './AppLink';
import { FaqSection } from './FaqSection';

interface HomeViewProps {
  onNavigate: (route: AppRoute) => void;
  savedIds: Set<string>;
  onToggleSave: (product: Product) => void;
}

const LEAD_FEATURE_ID = 'sorensen-linen-sofa';
const GRID_FEATURE_IDS = [
  'monolith-travertine-table',
  'verona-dining-table',
  'solis-alabaster-lamp',
];

const BRAND_STORY_IMAGE = '/src/assets/images/home_story_atelier_1797947115327.webp';

const MATERIAL_PILLARS = [
  {
    index: '01',
    title: 'Solid European Timbers',
    note: 'FSC-certified American walnut and quarter-sawn oak finished in plant-based matte oils that mature gracefully.',
  },
  {
    index: '02',
    title: 'Honed Natural Stone',
    note: 'Vein-cut Roman travertine and translucent Aragonese alabaster selected slab by slab for organic tonal depth.',
  },
  {
    index: '03',
    title: 'Tactile Belgian Textiles',
    note: 'Heavyweight unbleached flax linens and looped wool bouclé woven for breathability and quiet durability.',
  },
  {
    index: '04',
    title: 'Patinated Solid Metals',
    note: 'Unlacquered cast bronze and aged brass hardware milled in small batches to echo architectural warmth.',
  },
];

interface InspirationPlate {
  id: string;
  title: string;
  caption: string;
  category: Category;
  image: string;
  alt: string;
  span: 'wide' | 'narrow';
}

const INSPIRATION_PLATES: InspirationPlate[] = [
  {
    id: 'morning-salon',
    title: 'The Morning Salon',
    caption: 'Living Room · Belgian linen seating & Roman travertine',
    category: 'Living Room',
    image: '/src/assets/images/home_insp_salon_1797947112747.webp',
    alt: 'Sunlit contemporary living room with low warm ivory linen sofa, monolithic travertine coffee table, and limewash walls',
    span: 'wide',
  },
  {
    id: 'quiet-reading-corner',
    title: 'A Quiet Reading Corner',
    caption: 'Home Décor · Sculpted walnut & alabaster glow',
    category: 'Home Décor',
    image: '/src/assets/images/home_insp_reading_1797947117400.webp',
    alt: 'Intimate architectural reading nook featuring a sculpted walnut lounge chair in sand bouclé beside a glowing alabaster lamp on a travertine plinth',
    span: 'narrow',
  },
  {
    id: 'sunlit-dining-table',
    title: 'Afternoon Dining Light',
    caption: 'Dining · Pale European oak & woven paper cord',
    category: 'Dining',
    image: '/src/assets/images/home_insp_dining_1797947116517.webp',
    alt: 'Minimalist dining room with a long solid European white oak dining table, walnut paper-cord chairs, and travertine floors bathed in golden window light',
    span: 'narrow',
  },
  {
    id: 'calm-primary-suite',
    title: 'The Calm Primary Suite',
    caption: 'Bedroom · Solid walnut platform & raw flax linen',
    category: 'Bedroom',
    image: '/src/assets/images/home_insp_suite_1797947116972.webp',
    alt: 'Serene contemporary bedroom suite with a low solid walnut platform bed in oatmeal linen, pale oak bedside table, and soft morning daylight',
    span: 'wide',
  },
];

export function HomeView({ onNavigate, savedIds, onToggleSave }: HomeViewProps) {
  const leadProduct = PRODUCTS.find((p) => p.id === LEAD_FEATURE_ID) ?? PRODUCTS[0];
  const gridFeatured = GRID_FEATURE_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));
  const leadSaved = savedIds.has(leadProduct.id);

  return (
    <div className="flex flex-col">
      {/* 1. Split-Screen Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px] lg:min-h-[640px] bg-charcoal text-off-white border-b border-sand-beige/25 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-14 lg:p-20 gap-10">
          <span className="font-label text-[12px] leading-4 font-medium uppercase tracking-[1px] text-sand-beige">
            Architectural Furniture &amp; Objects
          </span>

          <div className="flex flex-col gap-6 my-auto py-4">
            <h1 className="font-display text-[38px] leading-[46px] sm:text-[46px] sm:leading-[54px] lg:text-[58px] lg:leading-[66px] tracking-[-0.6px] font-normal text-off-white max-w-[14ch] text-balance">
              Designed for the Way You Live.
            </h1>
            <p className="font-body text-[16px] leading-[27px] tracking-[0.1px] text-warm-ivory/80 max-w-[46ch] text-pretty">
              Quiet proportions, honest timber, and quarried stone crafted to order for calm residential interiors. Explore our permanent catalogue of fifteen foundational pieces.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <AppLink
                route={{ page: 'collection', initialCategory: 'all' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-sand-beige text-charcoal font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-off-white transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
              </AppLink>
              <AppLink
                route={{ page: 'about' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] border border-off-white/30 bg-transparent text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:border-sand-beige hover:text-sand-beige transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Discover Our Story</span>
              </AppLink>
            </div>
          </div>

          <div className="pt-6 border-t border-off-white/15 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] leading-[18px] tracking-[0.5px] text-warm-ivory/65 tabular-nums">
            <span>412 MERCER STREET · NEW YORK</span>
            <span>{PRODUCTS.length} PERMANENT EDITIONS</span>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[360px] sm:min-h-[440px] lg:min-h-[640px] overflow-hidden bg-light-surface-container">
          <ResilientImage
            src={HOME_HERO_IMAGE}
            alt="Sunlit architectural gallery residence featuring NESTORA modern furniture, stone surfaces, and warm natural shadows"
            fallbackLabel="NESTORA Studio"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. Featured Collection — Lead Spotlight + Curated 3-Column Grid */}
      <section className="py-20 md:py-28 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-light-primary">
                Signature Editions
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] tracking-[-0.3px] font-normal text-charcoal">
                Featured Collection
              </h2>
            </div>
            <AppLink
              route={{ page: 'collection', initialCategory: 'all' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.8px] font-medium text-light-primary hover:text-charcoal transition-colors w-fit whitespace-nowrap shrink-0"
            >
              <span>View All {PRODUCTS.length} Pieces</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            </AppLink>
          </div>

          {/* Large Editorial Spotlight Piece */}
          <article className="group grid grid-cols-1 lg:grid-cols-12 bg-light-surface-container-low border border-light-outline-variant hover:border-charcoal transition-colors duration-200 overflow-hidden items-stretch">
            <AppLink
              route={{ page: 'product', productId: leadProduct.id }}
              onNavigate={onNavigate}
              aria-label={`View ${leadProduct.name}`}
              className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-light-surface-container block"
            >
              <ResilientImage
                src={leadProduct.image}
                alt={leadProduct.imageAlt}
                fallbackLabel={leadProduct.name}
                loading="lazy"
                className="w-full h-full object-cover transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </AppLink>

            <div className="lg:col-span-5 p-8 md:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-[12px] uppercase tracking-[0.8px] font-medium text-light-primary">
                    {leadProduct.category} · Spotlight
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.4px] text-light-on-surface-variant tabular-nums">
                    {leadProduct.refId}
                  </span>
                </div>

                <AppLink
                  route={{ page: 'product', productId: leadProduct.id }}
                  onNavigate={onNavigate}
                  className="text-left w-fit"
                >
                  <h3 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-normal text-charcoal group-hover:text-light-primary transition-colors text-balance">
                    {leadProduct.name}
                  </h3>
                </AppLink>

                <p className="font-body text-[15px] leading-[25px] text-light-on-surface-variant text-pretty">
                  {leadProduct.fullDescription}
                </p>

                <div className="pt-2 flex flex-col gap-1 font-body text-[13px] text-light-on-surface-variant">
                  <span>{leadProduct.origin} · {leadProduct.leadTime}</span>
                  <span>Shown in {leadProduct.finishes[0].name}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-light-outline-variant flex items-center justify-between gap-4">
                <a
                  href={routeToPath({ page: 'product', productId: leadProduct.id })}
                  onClick={(e) => {
                    if (
                      e.button === 0 &&
                      !e.metaKey &&
                      !e.ctrlKey &&
                      !e.shiftKey &&
                      !e.altKey
                    ) {
                      e.preventDefault();
                      onNavigate({ page: 'product', productId: leadProduct.id });
                    }
                  }}
                  className="inline-flex items-center gap-2 font-label text-[13px] uppercase tracking-[0.8px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap"
                >
                  <span>View Specification</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleSave(leadProduct)}
                  aria-label={
                    leadSaved
                      ? `Remove ${leadProduct.name} from shortlist`
                      : `Save ${leadProduct.name} to shortlist`
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border font-label text-[11px] uppercase tracking-[0.7px] transition-colors whitespace-nowrap shrink-0 ${
                    leadSaved
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-charcoal/20 bg-light-surface text-charcoal hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    strokeWidth={1.6}
                    fill={leadSaved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{leadSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </article>

          {/* 3-Column Curated Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {gridFeatured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                headingLevel="h3"
                isSaved={savedIds.has(product.id)}
                onSelect={(id) => onNavigate({ page: 'product', productId: id })}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curated Rooms Directory */}
      <section className="py-20 md:py-28 bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-light-primary">
                Browse by Space
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] tracking-[-0.3px] font-normal text-charcoal">
                Curated Rooms
              </h2>
            </div>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-sm">
              Architectural silhouettes composed across four residential environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {CATEGORIES.map((category) => {
              const room = ROOM_METADATA[category];
              const count = PRODUCTS.filter((p) => p.category === category).length;
              return (
                <AppLink
                  key={category}
                  route={{ page: 'room', category }}
                  onNavigate={onNavigate}
                  className="group text-left flex flex-col bg-light-surface border border-light-outline-variant hover:border-charcoal transition-colors duration-200 overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                    <ResilientImage
                      src={room.heroImage}
                      alt={room.heroAlt}
                      fallbackLabel={category}
                      className="w-full h-full object-cover transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 md:p-7 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-label text-[11px] uppercase tracking-[0.9px] text-light-primary mb-1 tabular-nums">
                        {room.subtitle} · {count} {count === 1 ? 'Piece' : 'Pieces'}
                      </p>
                      <h3 className="font-headline text-[24px] leading-[32px] font-normal text-charcoal group-hover:text-light-primary transition-colors">
                        {category}
                      </h3>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 text-charcoal group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Brand Story & Material Craftsmanship */}
      <section className="py-20 md:py-28 bg-charcoal text-off-white">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-sand-beige">
                Brand Story &amp; Material Ethos
              </span>
              <h2 className="font-display text-[32px] leading-[40px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-off-white text-balance">
                Crafted to Age with Grace
              </h2>
              <p className="font-body text-[15px] leading-[26px] text-warm-ivory/80 max-w-[48ch] text-pretty">
                Every NESTORA edition is produced in small family-owned workshops across Northern Italy, Denmark, Belgium, Portugal, and Spain. We favor honest joinery, unfilled natural stone, and plant-based oils over fleeting seasonal trends—creating calm architectural furniture intended to gather character across decades of daily living.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <AppLink
                  route={{ page: 'about' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 font-label text-[12px] uppercase tracking-[0.9px] font-medium text-sand-beige hover:text-off-white transition-colors w-fit whitespace-nowrap"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                </AppLink>
                <AppLink
                  route={{ page: 'blog' }}
                  onNavigate={onNavigate}
                  className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-warm-ivory/70 hover:text-off-white transition-colors whitespace-nowrap"
                >
                  Read Craft Essays
                </AppLink>
              </div>
            </div>

            <figure className="lg:col-span-7 flex flex-col gap-3">
              <div className="aspect-[4/3] w-full overflow-hidden border border-off-white/15 bg-charcoal">
                <ResilientImage
                  src={BRAND_STORY_IMAGE}
                  alt="NESTORA design studio material table with solid walnut joinery samples, raw Roman travertine blocks, Belgian linen swatches, and brushed bronze hardware"
                  fallbackLabel="NESTORA Atelier"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="font-body text-[12px] leading-[18px] text-warm-ivory/60 italic">
                Material study table — solid walnut joinery, unfilled Roman travertine, Belgian flax linen, and milled bronze hardware.
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {MATERIAL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="pt-6 border-t border-off-white/20 flex flex-col gap-2.5"
              >
                <span className="font-mono text-[12px] text-sand-beige tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-headline text-[21px] leading-[29px] font-normal text-off-white">
                  {pillar.title}
                </h3>
                <p className="font-body text-[14px] leading-[23px] text-warm-ivory/75">
                  {pillar.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interior Inspiration Editorial Gallery */}
      <section className="py-20 md:py-28 bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-light-primary">
                Interior Inspiration
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] tracking-[-0.3px] font-normal text-charcoal">
                Spaces Shaped by Quiet Form
              </h2>
            </div>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-sm">
              Residential studies exploring daylight, circulation, and honest natural material pairings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {INSPIRATION_PLATES.map((plate) => (
              <AppLink
                key={plate.id}
                route={{ page: 'room', category: plate.category }}
                onNavigate={onNavigate}
                className={`group flex flex-col gap-3.5 text-left ${
                  plate.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div
                  className={`w-full overflow-hidden border border-light-outline-variant bg-light-surface-container ${
                    plate.span === 'wide'
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px]'
                  }`}
                >
                  <ResilientImage
                    src={plate.image}
                    alt={plate.alt}
                    fallbackLabel={plate.title}
                    className="w-full h-full object-cover transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-0.5">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-display text-[21px] leading-[28px] font-normal text-charcoal group-hover:text-light-primary transition-colors">
                      {plate.title}
                    </h3>
                    <span className="font-body text-[13px] text-light-on-surface-variant">
                      {plate.caption}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-charcoal/70 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* 6. From the Journal */}
      <section className="py-20 md:py-28 bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.9px] font-medium text-light-primary">
                The Journal
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] tracking-[-0.3px] font-normal text-charcoal">
                Essays on Material &amp; Form
              </h2>
            </div>
            <AppLink
              route={{ page: 'blog' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.8px] font-medium text-light-primary hover:text-charcoal transition-colors w-fit whitespace-nowrap shrink-0"
            >
              <span>Read Journal</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {JOURNAL_ARTICLES.map((article) => (
              <AppLink
                key={article.id}
                route={{ page: 'article', articleId: article.id }}
                onNavigate={onNavigate}
                className="group text-left bg-light-surface-container-low border border-light-outline-variant hover:border-charcoal transition-colors duration-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fallbackLabel={article.title}
                    className="w-full h-full object-cover transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 md:p-7 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.8px] text-light-primary">
                      {article.category} · {article.readTime}
                    </span>
                    <h3 className="font-display text-[20px] leading-[28px] font-normal text-charcoal group-hover:text-light-primary transition-colors text-balance">
                      {article.title}
                    </h3>
                  </div>
                  <span className="font-body text-[12px] text-light-on-surface-variant">
                    {article.author} · {article.publishedAt}
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <FaqSection items={HOME_FAQS} onNavigate={onNavigate} surface="linen" />
    </div>
  );
}
