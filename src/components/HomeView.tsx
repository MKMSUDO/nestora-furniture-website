import { ArrowRight } from 'lucide-react';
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

  return (
    <div className="flex flex-col bg-light-surface">
      {/* 1. Light Editorial Masthead & Panoramic Hero Photograph */}
      <section className="bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-8 md:pt-16 md:pb-12">
          <div className="pb-6 mb-8 border-b border-charcoal/12 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] leading-[18px] tracking-[0.55px] uppercase text-light-on-surface-variant tabular-nums">
            <span>412 Mercer Street · New York</span>
            <span>{PRODUCTS.length} Permanent Editions</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-[11px] md:text-[12px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                Architectural Furniture &amp; Objects
              </span>
              <h1 className="font-display text-[40px] leading-[48px] sm:text-[52px] sm:leading-[60px] lg:text-[64px] lg:leading-[72px] tracking-[-0.6px] font-normal text-charcoal max-w-[14ch] text-balance">
                Designed for the Way You Live.
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6 lg:pb-1.5">
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-light-on-surface-variant max-w-[46ch] text-pretty">
                Quiet proportions, honest timber, and quarried stone crafted to order for calm residential interiors. Explore our permanent catalogue of fifteen foundational pieces.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <AppLink
                  route={{ page: 'collection', initialCategory: 'all' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-charcoal text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-light-primary transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </AppLink>
                <AppLink
                  route={{ page: 'about' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] border border-charcoal/25 bg-transparent text-charcoal font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:border-charcoal transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Discover Our Story</span>
                </AppLink>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-0 sm:px-6 md:px-12">
          <div className="w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[640px] overflow-hidden bg-light-surface-container-low">
            <ResilientImage
              src={HOME_HERO_IMAGE}
              alt="Sunlit architectural gallery residence featuring NESTORA modern furniture, stone surfaces, and warm natural shadows"
              fallbackLabel="NESTORA Studio"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. Featured Collection — Lead Spotlight + Curated 3-Column Grid */}
      <section className="py-20 md:py-24 lg:py-28 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-12 lg:gap-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] md:text-[12px] uppercase tracking-[1px] font-medium text-light-primary">
                Signature Editions
              </span>
              <h2 className="font-display text-[32px] leading-[40px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-charcoal">
                Featured Collection
              </h2>
            </div>
            <AppLink
              route={{ page: 'collection', initialCategory: 'all' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors w-fit whitespace-nowrap shrink-0"
            >
              <span>View All {PRODUCTS.length} Pieces</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </AppLink>
          </div>

          <ProductCard
            product={leadProduct}
            featured
            headingLevel="h3"
            isSaved={savedIds.has(leadProduct.id)}
            onSelect={(id) => onNavigate({ page: 'product', productId: id })}
            onToggleSave={onToggleSave}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-12 gap-y-14 lg:gap-y-16 items-stretch">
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

      {/* 3. Curated Rooms Directory — Borderless Editorial Plates */}
      <section className="py-20 md:py-24 lg:py-28 bg-light-surface-container-low border-t border-charcoal/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-12 lg:gap-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] md:text-[12px] uppercase tracking-[1px] font-medium text-light-primary">
                Browse by Space
              </span>
              <h2 className="font-display text-[32px] leading-[40px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-charcoal">
                Curated Rooms
              </h2>
            </div>
            <p className="font-body text-[14.5px] leading-[23px] text-light-on-surface-variant max-w-sm text-pretty">
              Architectural silhouettes composed across four residential environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 lg:gap-y-16">
            {CATEGORIES.map((category) => {
              const room = ROOM_METADATA[category];
              const count = PRODUCTS.filter((p) => p.category === category).length;
              return (
                <AppLink
                  key={category}
                  route={{ page: 'room', category }}
                  onNavigate={onNavigate}
                  className="group text-left flex flex-col h-full"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                    <ResilientImage
                      src={room.heroImage}
                      alt={room.heroAlt}
                      fallbackLabel={category}
                      className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-5 pb-4 border-b border-charcoal/12 flex items-end justify-between gap-4 mt-auto">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-[11px] leading-4 font-medium uppercase tracking-[0.95px] text-light-primary tabular-nums">
                        {room.subtitle} · {count} {count === 1 ? 'Piece' : 'Pieces'}
                      </span>
                      <h3 className="font-display text-[26px] leading-[34px] md:text-[30px] md:leading-[38px] font-normal text-charcoal group-hover:text-light-primary transition-colors duration-200">
                        {category}
                      </h3>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 mb-2 text-charcoal/70 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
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
      <section className="py-20 md:py-24 lg:py-28 bg-charcoal text-off-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-16 lg:gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-[11px] md:text-[12px] uppercase tracking-[1px] font-medium text-sand-beige">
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
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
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
              <div className="aspect-[16/11] w-full overflow-hidden bg-charcoal">
                <ResilientImage
                  src={BRAND_STORY_IMAGE}
                  alt="NESTORA design studio material table with solid walnut joinery samples, raw Roman travertine blocks, Belgian linen swatches, and brushed bronze hardware"
                  fallbackLabel="NESTORA Atelier"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="font-body text-[12.5px] leading-[20px] text-warm-ivory/60 italic">
                Material study table — solid walnut joinery, unfilled Roman travertine, Belgian flax linen, and milled bronze hardware.
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {MATERIAL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="pt-6 border-t border-off-white/15 flex flex-col gap-2.5"
              >
                <span className="font-mono text-[11px] text-sand-beige tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-display text-[22px] leading-[30px] font-normal text-off-white">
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
      <section className="py-20 md:py-24 lg:py-28 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-12 lg:gap-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] md:text-[12px] uppercase tracking-[1px] font-medium text-light-primary">
                Interior Inspiration
              </span>
              <h2 className="font-display text-[32px] leading-[40px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-charcoal">
                Spaces Shaped by Quiet Form
              </h2>
            </div>
            <p className="font-body text-[14.5px] leading-[23px] text-light-on-surface-variant max-w-sm text-pretty">
              Residential studies exploring daylight, circulation, and honest natural material pairings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16">
            {INSPIRATION_PLATES.map((plate) => (
              <AppLink
                key={plate.id}
                route={{ page: 'room', category: plate.category }}
                onNavigate={onNavigate}
                className={`group flex flex-col gap-4 text-left ${
                  plate.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-[460px] xl:h-[500px] overflow-hidden bg-light-surface-container-low">
                  <ResilientImage
                    src={plate.image}
                    alt={plate.alt}
                    fallbackLabel={plate.title}
                    className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 pb-3 border-b border-charcoal/12">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-display text-[22px] leading-[30px] md:text-[24px] md:leading-[32px] font-normal text-charcoal group-hover:text-light-primary transition-colors duration-200">
                      {plate.title}
                    </h3>
                    <span className="font-body text-[13.5px] text-light-on-surface-variant">
                      {plate.caption}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 mb-1.5 text-charcoal/70 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* 6. From the Journal — Magazine Layout matching BlogView */}
      <section className="py-20 md:py-24 lg:py-28 bg-light-surface-container-low border-t border-charcoal/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-12 lg:gap-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] md:text-[12px] uppercase tracking-[1px] font-medium text-light-primary">
                The Journal
              </span>
              <h2 className="font-display text-[32px] leading-[40px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] font-normal text-charcoal">
                Essays on Material &amp; Form
              </h2>
            </div>
            <AppLink
              route={{ page: 'blog' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors w-fit whitespace-nowrap shrink-0"
            >
              <span>Read Journal</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 xl:gap-x-12 gap-y-14 items-stretch">
            {JOURNAL_ARTICLES.map((article) => (
              <AppLink
                key={article.id}
                route={{ page: 'article', articleId: article.id }}
                onNavigate={onNavigate}
                className="group text-left flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fallbackLabel={article.title}
                    className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-5 pb-4 border-b border-charcoal/12 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.9px] font-medium text-light-primary">
                      {article.category} · {article.readTime}
                    </span>
                    <h3 className="font-display text-[22px] leading-[30px] font-normal text-charcoal group-hover:text-light-primary transition-colors duration-200 text-balance">
                      {article.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="font-body text-[12.5px] text-light-on-surface-variant">
                      {article.author} · {article.publishedAt}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-charcoal/65 group-hover:text-light-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <FaqSection items={HOME_FAQS} onNavigate={onNavigate} surface="light" />
    </div>
  );
}
