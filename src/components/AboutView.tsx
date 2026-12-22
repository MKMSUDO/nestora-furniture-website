import { ArrowRight } from 'lucide-react';
import { ABOUT_HERO_IMAGE, PRODUCTS, type AppRoute } from '../data/catalogue';
import { ABOUT_FAQS } from '../data/faqs';
import { ResilientImage } from './ResilientImage';
import { AppLink } from './AppLink';
import { FaqSection } from './FaqSection';

interface AboutViewProps {
  onNavigate: (route: AppRoute) => void;
}

const SALON_IMAGE = '/src/assets/images/home_insp_salon_1797947112747.webp';
const DINING_IMAGE = '/src/assets/images/home_insp_dining_1797947116517.webp';
const JOINERY_IMAGE = '/src/assets/images/blog_walnut_joinery_1797928162633.webp';
const TRAVERTINE_IMAGE = '/src/assets/images/blog_travertine_quarry_1797928163839.webp';

const DESIGN_APPROACH = [
  {
    index: '01',
    title: 'Balanced Proportions',
    description:
      'Every piece begins with how it sits in a room. Low silhouettes and measured clearances keep walls, windows, and walkways feeling open rather than crowded.',
  },
  {
    index: '02',
    title: 'Everyday Comfort',
    description:
      'Good design should be easy to live with. Deep down-wrapped cushions, gently curved wooden backrests, and smooth stone surfaces are shaped for real daily use.',
  },
  {
    index: '03',
    title: 'Made to Last',
    description:
      'Instead of rotating collections every season, we maintain a focused permanent catalogue crafted individually to order with solid materials and clean joinery.',
  },
];

const MATERIAL_NOTES = [
  {
    title: 'Solid Timbers',
    description:
      'Walnut and European oak finished in matte plant-based oils keep their natural grain open to the touch and develop a softer warmth over the years.',
  },
  {
    title: 'Natural Stone & Light',
    description:
      'Unfilled Roman travertine and hand-turned Spanish alabaster bring calm texture by day and a gentle diffused glow after dusk.',
  },
  {
    title: 'Soft Textiles',
    description:
      'Heavyweight Belgian linen, woven bouclé, and twisted Danish paper cord add quiet comfort while remaining breathable and repairable.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Design Consultation',
    description:
      'Quiet studio or remote conversations to talk through room dimensions, natural light, and finish pairings.',
  },
  {
    step: '02',
    title: 'Material Selection',
    description:
      'Physical sample boxes of wood, stone, and fabric so you can compare tones in your own home before deciding.',
  },
  {
    step: '03',
    title: 'Workshop Fabrication',
    description:
      'Each piece is built to order by skilled partner cabinetmakers, stonecutters, and upholsterers across Europe.',
  },
  {
    step: '04',
    title: 'White-Glove Delivery',
    description:
      'Scheduled inside placement, careful assembly, and packaging removal so your furniture arrives ready to enjoy.',
  },
];

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="flex flex-col bg-light-surface">
      {/* 1. Strong, Calm Editorial Introduction */}
      <section className="bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-8 md:pt-16 md:pb-12">
          <div className="pb-6 mb-8 border-b border-charcoal/12 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.55px] text-light-on-surface-variant">
            <span>About NESTORA</span>
            <span>New York · Milan · Copenhagen</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-[11.5px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                Our Story
              </span>
              <h1 className="font-display text-[38px] leading-[46px] sm:text-[50px] sm:leading-[58px] lg:text-[62px] lg:leading-[70px] tracking-[-0.6px] font-normal text-charcoal text-balance">
                Furniture Made to Feel at Home With
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:pb-1.5">
              <p className="font-body text-[15.5px] md:text-[16.5px] leading-[27px] text-light-on-surface-variant max-w-[46ch] text-pretty">
                NESTORA creates calm, thoughtfully proportioned furniture and lighting for everyday living. Working with small workshops across Europe, we focus on simple shapes, honest materials, and pieces that grow more familiar with time.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-0 sm:px-6 md:px-12">
          <figure>
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] lg:max-h-[600px] overflow-hidden bg-light-surface-container-low">
              <ResilientImage
                src={ABOUT_HERO_IMAGE}
                alt="NESTORA material library table with solid walnut, travertine stone, Belgian linen, and bronze samples"
                fallbackLabel="NESTORA Studio"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 px-6 sm:px-0 font-body text-[12.5px] leading-[20px] text-light-on-surface-variant italic">
              Material study table — comparing oiled timber, honed travertine, raw linen, and unlacquered bronze in daylight.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Vision & Design Philosophy */}
      <section className="py-20 md:py-28 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Vision &amp; Philosophy
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[38px] md:leading-[46px] font-normal text-charcoal text-balance">
                Spaces That Let You Slow Down
              </h2>
            </div>

            <div className="flex flex-col gap-4 font-body text-[15.5px] leading-[27px] text-light-on-surface-variant text-pretty">
              <p>
                A home does not need loud statements or overflowing rooms to feel warm. Our vision is simple: design furniture that brings a sense of ease to the spaces where people gather, read, eat, and rest.
              </p>
              <p>
                We stay intentionally close to a warm, quiet palette—natural wood tones, pale stone, soft plaster, and unbleached textiles. When rooms are free of visual clutter, daylight, comfort, and good company naturally take centre stage.
              </p>
            </div>

            <div className="pt-2">
              <AppLink
                route={{ page: 'collection', initialCategory: 'all' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 font-label text-[12px] uppercase tracking-[0.9px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap"
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <figure className="lg:col-span-7 flex flex-col gap-3">
            <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
              <ResilientImage
                src={SALON_IMAGE}
                alt="Sunlit living room arranged with low ivory linen seating, travertine coffee table, and quiet neutral walls"
                fallbackLabel="NESTORA Living Space"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="font-body text-[12.5px] leading-[20px] text-light-on-surface-variant italic">
              Calm proportions and open floor space allow natural light and tactile finishes to breathe.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. Our Approach to Furniture Design + Visual Diptych */}
      <section className="py-20 md:py-28 bg-light-surface-container-low border-y border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-charcoal/12">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Design Approach
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[40px] md:leading-[48px] font-normal text-charcoal text-balance">
                Thoughtful Form for Everyday Life
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-[15px] leading-[25px] text-light-on-surface-variant max-w-[46ch] text-pretty">
              We look closely at small practical moments—how wide a dining table needs to feel welcoming, how a sofa cushions an evening film, and how a cabinet hides clutter without looking heavy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {DESIGN_APPROACH.map((item) => (
              <div key={item.index} className="flex flex-col gap-3">
                <span className="font-mono text-[11.5px] text-light-primary tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-[23px] leading-[30px] font-normal text-charcoal">
                  {item.title}
                </h3>
                <p className="font-body text-[14.5px] leading-[24px] text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Two-Plate Interior & Craftsmanship Diptych */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-2">
            <figure className="lg:col-span-7 flex flex-col gap-3">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <ResilientImage
                  src={DINING_IMAGE}
                  alt="European oak dining table and walnut paper-cord chairs in warm afternoon light"
                  fallbackLabel="NESTORA Dining"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="font-body text-[12.5px] text-light-on-surface-variant italic">
                Generous dining surfaces designed for unhurried gatherings.
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 flex flex-col gap-3">
              <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[300px] w-full overflow-hidden bg-light-surface-container">
                <ResilientImage
                  src={JOINERY_IMAGE}
                  alt="Close-up of solid American walnut dovetail joinery with wood shavings and brass hand plane"
                  fallbackLabel="Timber Joinery"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="font-body text-[12.5px] text-light-on-surface-variant italic">
                Traditional mortise and dovetail joinery built to stay sturdy for years.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Materials, Comfort & Quality */}
      <section className="py-20 md:py-28 bg-light-surface border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <figure className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-3">
            <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low">
              <ResilientImage
                src={TRAVERTINE_IMAGE}
                alt="Honed Italian Roman travertine stone slabs leaning against a sunlit plaster wall"
                fallbackLabel="Roman Travertine"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <figcaption className="font-body text-[12.5px] text-light-on-surface-variant italic">
              Unfilled honed travertine selected for its subtle veining and calm matte finish.
            </figcaption>
          </figure>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Materials, Comfort &amp; Quality
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[38px] md:leading-[46px] font-normal text-charcoal text-balance">
                Honest Materials That Age Naturally
              </h2>
              <p className="font-body text-[15.5px] leading-[26px] text-light-on-surface-variant max-w-[50ch] text-pretty">
                How furniture feels under your hand matters as much as how it looks across the room. We choose natural materials that stay inviting to live with, clean easily, and gain quiet character rather than wearing out.
              </p>
            </div>

            <div className="divide-y divide-charcoal/12 border-y border-charcoal/12">
              {MATERIAL_NOTES.map((mat) => (
                <div key={mat.title} className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
                  <h3 className="font-display text-[20px] leading-[26px] font-normal text-charcoal">
                    {mat.title}
                  </h3>
                  <p className="sm:col-span-2 font-body text-[14.5px] leading-[23px] text-light-on-surface-variant">
                    {mat.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <AppLink
                route={{ page: 'blog' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 font-label text-[12px] uppercase tracking-[0.9px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap"
              >
                <span>Read Our Material Journal</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Grounded Snapshot + From Conversation to Placement */}
      <section className="py-20 md:py-24 bg-light-surface-container-low border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-16">
          {/* Quiet Catalogue Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-14 border-b border-charcoal/12">
            <div className="flex flex-col gap-1.5">
              <span className="font-display text-[42px] leading-[50px] text-charcoal tabular-nums">
                {PRODUCTS.length}
              </span>
              <span className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-primary font-medium">
                Core Editions
              </span>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant pt-1 max-w-[34ch]">
                A permanent collection across living, bedroom, dining, and lighting rather than fast seasonal turnover.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-display text-[42px] leading-[50px] text-charcoal tabular-nums">
                5
              </span>
              <span className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-primary font-medium">
                European Regions
              </span>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant pt-1 max-w-[34ch]">
                Partner workshops across Northern Italy, Denmark, Belgium, Portugal, and Spain.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-display text-[42px] leading-[50px] text-charcoal tabular-nums">
                100%
              </span>
              <span className="font-label text-[11.5px] uppercase tracking-[0.85px] text-light-primary font-medium">
                Made to Order
              </span>
              <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant pt-1 max-w-[34ch]">
                Each piece is crafted individually once selected, avoiding unnecessary stock and excess waste.
              </p>
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="flex flex-col gap-10">
            <div>
              <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
                How We Work
              </span>
              <h2 className="font-display text-[30px] leading-[38px] md:text-[36px] md:leading-[44px] font-normal text-charcoal mt-1.5">
                From First Sketch to Final Placement
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="pt-5 border-t border-charcoal/18 flex flex-col gap-2.5"
                >
                  <span className="font-mono text-[11.5px] text-light-primary tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[21px] leading-[28px] font-normal text-charcoal">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[23px] text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Personal Studio Invitation */}
      <section className="py-16 md:py-22 bg-charcoal text-off-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-2.5">
            <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-sand-beige">
              Get in Touch
            </span>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-normal text-off-white">
              Visit the Mercer Street Atelier
            </h2>
            <p className="font-body text-[15px] leading-[25px] text-warm-ivory/80">
              See wood finishes, fabric weaves, and stone tones up close in natural light—or reach out with questions about dimensions, finishes, or a room you are planning.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <AppLink
              route={{ page: 'contact', prefillSubject: 'Private Showroom Appointment' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-sand-beige text-charcoal font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-off-white transition-colors whitespace-nowrap"
            >
              <span>Schedule Appointment</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </AppLink>
            <AppLink
              route={{ page: 'contact' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] border border-off-white/30 text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:border-sand-beige hover:text-sand-beige transition-colors whitespace-nowrap"
            >
              <span>Contact Studio</span>
            </AppLink>
          </div>
        </div>
      </section>

      <FaqSection items={ABOUT_FAQS} onNavigate={onNavigate} surface="light" />
    </div>
  );
}
