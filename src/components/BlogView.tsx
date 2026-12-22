import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  JOURNAL_HERO_ALT,
  JOURNAL_HERO_IMAGE,
  type JournalCategory,
} from '../data/journal';
import type { AppRoute } from '../data/catalogue';
import { ResilientImage } from './ResilientImage';
import { AppLink } from './AppLink';

interface BlogViewProps {
  onSelectArticle: (articleId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function BlogView({ onSelectArticle, onNavigate }: BlogViewProps) {
  const [activeCategory, setActiveCategory] = useState<JournalCategory | 'all'>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<JournalCategory | 'all', number> = {
      all: JOURNAL_ARTICLES.length,
      Materials: 0,
      Architecture: 0,
      Craft: 0,
    };
    for (const article of JOURNAL_ARTICLES) {
      counts[article.category] += 1;
    }
    return counts;
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((article) => article.category === activeCategory);
  }, [activeCategory]);

  const showLeadSplit = activeCategory === 'all' && filteredArticles.length >= 3;
  const leadArticle = showLeadSplit ? filteredArticles[0] : null;
  const gridArticles = showLeadSplit ? filteredArticles.slice(1) : filteredArticles;

  const handleRoute = (next: AppRoute) => {
    if (next.page === 'article') {
      onSelectArticle(next.articleId);
      return;
    }
    onNavigate(next);
  };

  return (
    <div className="flex flex-col bg-light-surface">
      {/* Magazine Masthead & Category Index */}
      <section className="bg-light-surface border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-8 md:pt-16 md:pb-12">
          <div className="pb-6 mb-8 border-b border-charcoal/12 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.55px] text-light-on-surface-variant tabular-nums">
            <span>NESTORA Journal</span>
            <span>Volume IV · 2026</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-[11.5px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                Material Studies &amp; Architecture
              </span>
              <h1 className="font-display text-[38px] leading-[46px] sm:text-[50px] sm:leading-[58px] lg:text-[62px] lg:leading-[70px] tracking-[-0.6px] font-normal text-charcoal text-balance">
                Essays on Material, Light &amp; Craft
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:pb-1.5">
              <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-light-on-surface-variant max-w-[46ch] text-pretty">
                Field notes from Italian stone quarries, European joinery benches, and calm residential spaces—written for architects, collectors, and anyone building rooms meant to last.
              </p>
            </div>
          </div>
        </div>

        {/* Clean Muuto-Style Underline Category Strip */}
        <div className="border-t border-charcoal/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
            <nav
              aria-label="Journal categories"
              className="flex items-center gap-6 md:gap-9 overflow-x-auto no-scrollbar -mb-px"
            >
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                aria-pressed={activeCategory === 'all'}
                className={`group py-4 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 ${
                  activeCategory === 'all'
                    ? 'border-charcoal text-charcoal'
                    : 'border-transparent text-light-on-surface-variant hover:text-charcoal hover:border-charcoal/30'
                }`}
              >
                <span
                  className={`font-label text-[13px] md:text-[14px] leading-5 tracking-[0.2px] ${
                    activeCategory === 'all' ? 'font-medium' : 'font-normal'
                  }`}
                >
                  All Essays
                </span>
                <span className="font-mono text-[10px] leading-none tabular-nums -translate-y-1.5 text-light-primary">
                  {categoryCounts.all}
                </span>
              </button>

              {JOURNAL_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`group py-4 inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 ${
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
                      {category}
                    </span>
                    <span
                      className={`font-mono text-[10px] leading-none tabular-nums -translate-y-1.5 ${
                        isActive ? 'text-light-primary' : 'text-light-on-surface-variant/75'
                      }`}
                    >
                      {categoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </nav>

            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.45px] text-light-on-surface-variant whitespace-nowrap shrink-0 tabular-nums">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'Essay' : 'Essays'}
            </span>
          </div>
        </div>
      </section>

      {/* Main Magazine Feed */}
      <section className="py-14 md:py-20 lg:py-24 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-20 lg:gap-24">
          {/* Cover Feature Story (Borderless Editorial Split) */}
          {leadArticle && (
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-16 lg:pb-20 border-b border-charcoal/12">
              <AppLink
                route={{ page: 'article', articleId: leadArticle.id }}
                onNavigate={handleRoute}
                className="lg:col-span-7 xl:col-span-8 aspect-[4/3] lg:aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low block"
                aria-label={`Read essay: ${leadArticle.title}`}
              >
                <ResilientImage
                  src={leadArticle.coverImage}
                  alt={leadArticle.coverAlt}
                  fallbackLabel={leadArticle.title}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </AppLink>

              <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between gap-8 h-full py-1 lg:py-3">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2 font-label text-[11px] leading-4 uppercase tracking-[0.9px] text-light-primary">
                    <span>Cover Story</span>
                    <span aria-hidden="true" className="text-charcoal/30">·</span>
                    <span>{leadArticle.category}</span>
                    <span aria-hidden="true" className="text-charcoal/30">·</span>
                    <span className="text-light-on-surface-variant">{leadArticle.readTime}</span>
                  </div>

                  <AppLink
                    route={{ page: 'article', articleId: leadArticle.id }}
                    onNavigate={handleRoute}
                    className="text-left"
                  >
                    <h2 className="font-display text-[30px] leading-[38px] md:text-[38px] md:leading-[46px] tracking-[-0.3px] font-normal text-charcoal group-hover:text-light-primary transition-colors text-balance">
                      {leadArticle.title}
                    </h2>
                  </AppLink>

                  <p className="font-body text-[15px] leading-[26px] text-light-on-surface-variant text-pretty">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-charcoal/12 flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-body text-[13.5px] font-medium text-charcoal truncate">
                      {leadArticle.author}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {leadArticle.publishedAt}
                    </span>
                  </div>

                  <AppLink
                    route={{ page: 'article', articleId: leadArticle.id }}
                    onNavigate={handleRoute}
                    className="inline-flex items-center gap-2 font-label text-[11.5px] uppercase tracking-[0.85px] font-medium text-charcoal group-hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read Essay</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </AppLink>
                </div>
              </div>
            </article>
          )}

          {/* Secondary / Filtered Magazine Plates */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-charcoal/12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  {activeCategory === 'all' ? 'More From the Issue' : activeCategory}
                </span>
                <h2 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-normal text-charcoal mt-1">
                  {activeCategory === 'all' ? 'Recent Monographs' : `${activeCategory} Essays`}
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.45px] text-light-on-surface-variant tabular-nums">
                {gridArticles.length} {gridArticles.length === 1 ? 'Article' : 'Articles'}
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-x-10 lg:gap-x-14 gap-y-16 lg:gap-y-20 items-stretch ${
                gridArticles.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
              }`}
            >
              {gridArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col h-full"
                >
                  <AppLink
                    route={{ page: 'article', articleId: article.id }}
                    onNavigate={handleRoute}
                    className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low block text-left"
                    aria-label={`Read essay: ${article.title}`}
                  >
                    <ResilientImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      fallbackLabel={article.title}
                      className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </AppLink>

                  <div className="pt-5 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2 font-label text-[11px] leading-4 tracking-[0.85px] uppercase text-light-primary">
                        <span>{article.issue}</span>
                        <span aria-hidden="true" className="text-charcoal/30">·</span>
                        <span>{article.category}</span>
                        <span aria-hidden="true" className="text-charcoal/30">·</span>
                        <span className="text-light-on-surface-variant">{article.readTime}</span>
                      </div>

                      <AppLink
                        route={{ page: 'article', articleId: article.id }}
                        onNavigate={handleRoute}
                        className="text-left"
                      >
                        <h3 className="font-display text-[25px] leading-[33px] md:text-[28px] md:leading-[36px] font-normal text-charcoal group-hover:text-light-primary transition-colors text-balance">
                          {article.title}
                        </h3>
                      </AppLink>

                      <p className="font-body text-[14.5px] leading-[24px] text-light-on-surface-variant max-w-[56ch] text-pretty">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-charcoal/12 flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12.5px]">
                        <span className="font-body font-medium text-charcoal">
                          {article.author}
                        </span>
                        <span aria-hidden="true" className="text-charcoal/30">·</span>
                        <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                          {article.publishedAt}
                        </span>
                      </div>

                      <AppLink
                        route={{ page: 'article', articleId: article.id }}
                        onNavigate={handleRoute}
                        className="inline-flex items-center gap-1.5 font-label text-[11.5px] uppercase tracking-[0.85px] font-medium text-charcoal group-hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Read Essay</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </AppLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Atelier Note & Sample Box Invitation */}
      <section className="py-16 md:py-24 bg-light-surface-container-low border-t border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
            <ResilientImage
              src={JOURNAL_HERO_IMAGE}
              alt={JOURNAL_HERO_ALT}
              fallbackLabel="NESTORA Material Library"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-[11.5px] uppercase tracking-[0.95px] font-medium text-light-primary">
              Print &amp; Material Library
            </span>
            <h2 className="font-display text-[30px] leading-[38px] md:text-[38px] md:leading-[46px] font-normal text-charcoal text-balance">
              Experience the Materials in Natural Light
            </h2>
            <p className="font-body text-[15px] leading-[26px] text-light-on-surface-variant max-w-[48ch] text-pretty">
              Trade architects and residential clients may request curated boxes of travertine, oiled walnut, and Belgian linen finishes referenced throughout Volume IV of the NESTORA Journal.
            </p>
            <div className="pt-2">
              <AppLink
                route={{
                  page: 'contact',
                  prefillSubject: 'Journal & Sample Box Request',
                  prefillNotes: 'I would like to request material samples referenced in the NESTORA Journal.',
                }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-charcoal text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-light-primary transition-colors whitespace-nowrap shrink-0 w-fit"
              >
                <span>Request Sample Box</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
