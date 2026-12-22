import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/journal';
import { PRODUCTS, type AppRoute } from '../data/catalogue';
import { ResilientImage } from './ResilientImage';
import { AppLink } from './AppLink';
import { ShareBar } from './ShareBar';

interface ArticleDetailViewProps {
  article: JournalArticle;
  onNavigate: (route: AppRoute) => void;
  onSelectArticle: (articleId: string) => void;
}

export function ArticleDetailView({
  article,
  onNavigate,
  onSelectArticle,
}: ArticleDetailViewProps) {
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(1);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setReadProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [article.id]);

  const relatedProducts = article.relatedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  const inlineFeatureProduct = relatedProducts[0] ?? null;
  const otherArticles = JOURNAL_ARTICLES.filter((item) => item.id !== article.id);

  const handleJumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col bg-light-surface">
      {/* Hairline Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="sticky top-20 z-30 h-[2px] w-full bg-charcoal/8 overflow-hidden"
      >
        <div
          className="h-full w-full bg-light-primary origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* Quiet Editorial Top Bar */}
      <div className="border-b border-charcoal/10 bg-light-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
          <AppLink
            route={{ page: 'blog' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 font-label text-[11.5px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            <span>Back to Journal</span>
          </AppLink>

          <span className="font-mono text-[11px] uppercase tracking-[0.45px] text-light-on-surface-variant hidden sm:inline">
            {article.issue} · {article.category}
          </span>
        </div>
      </div>

      {/* Magazine Article */}
      <article className="bg-light-surface">
        {/* Print-Inspired Masthead */}
        <header className="max-w-[1080px] mx-auto px-6 md:px-12 pt-12 pb-10 md:pt-20 md:pb-14 flex flex-col gap-6 text-center items-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5 font-label text-[11.5px] leading-4 uppercase tracking-[0.95px] text-light-primary">
            <span>{article.issue}</span>
            <span aria-hidden="true" className="text-charcoal/30">·</span>
            <span>{article.category}</span>
          </div>

          <h1 className="font-display text-[34px] leading-[42px] sm:text-[44px] sm:leading-[52px] lg:text-[54px] lg:leading-[62px] tracking-[-0.5px] font-normal text-charcoal max-w-4xl text-balance">
            {article.title}
          </h1>

          <p className="font-body text-[16.5px] md:text-[18px] leading-[28px] md:leading-[30px] text-light-on-surface-variant max-w-2xl text-pretty">
            {article.subtitle}
          </p>

          <div className="pt-6 mt-2 border-t border-charcoal/12 w-full max-w-xl flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-[13px]">
            <div className="flex items-center gap-2">
              <span className="font-medium text-charcoal">{article.author}</span>
              <span aria-hidden="true" className="text-charcoal/30">—</span>
              <span className="text-light-on-surface-variant">{article.authorRole}</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11.5px] text-light-on-surface-variant tabular-nums">
              <span>{article.publishedAt}</span>
              <span aria-hidden="true" className="text-charcoal/30">·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </header>

        {/* Expansive Full-Width Lead Photograph */}
        <figure className="max-w-[1440px] mx-auto px-0 sm:px-6 md:px-12 pb-14 md:pb-20">
          <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] lg:max-h-[680px] w-full overflow-hidden bg-light-surface-container-low">
            <ResilientImage
              src={article.coverImage}
              alt={article.coverAlt}
              fallbackLabel={article.title}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3.5 px-6 sm:px-0 font-body text-[12.5px] leading-[20px] text-light-on-surface-variant italic">
            {article.figureCaption}
          </figcaption>
        </figure>

        {/* Editorial Reading Layout (8 / 4) */}
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pb-20 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Main Essay Column */}
          <div className="lg:col-span-8 flex flex-col gap-14 max-w-[66ch]">
            {article.sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <div className="pt-6 border-t border-charcoal/12 first:pt-0 first:border-t-0 flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.8px] text-light-primary tabular-nums">
                    {String(sectionIndex + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-[26px] leading-[34px] md:text-[32px] md:leading-[40px] font-normal text-charcoal text-balance">
                    {section.heading}
                  </h2>
                </div>

                {section.paragraphs.map((paragraph, pIndex) => {
                  const isOpeningDropCap = sectionIndex === 0 && pIndex === 0;
                  return (
                    <p
                      key={`${section.id}-p-${pIndex}`}
                      className={`font-body text-[16px] md:text-[16.5px] leading-[29px] md:leading-[31px] text-charcoal/90 text-pretty ${
                        isOpeningDropCap
                          ? 'first-letter:font-display first-letter:text-[58px] first-letter:leading-[48px] first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:text-charcoal'
                          : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  );
                })}

                {section.pullQuote && (
                  <blockquote className="my-4 py-9 border-y border-charcoal/18 flex flex-col gap-3.5">
                    <p className="font-display italic text-[23px] leading-[34px] md:text-[28px] md:leading-[40px] text-charcoal text-balance">
                      “{section.pullQuote.quote}”
                    </p>
                    {section.pullQuote.attribution && (
                      <cite className="not-italic font-label text-[11.5px] uppercase tracking-[0.9px] text-light-primary">
                        — {section.pullQuote.attribution}
                      </cite>
                    )}
                  </blockquote>
                )}

                {section.table && (
                  <div className="my-3 flex flex-col gap-2.5">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] text-light-on-surface-variant">
                      {section.table.caption}
                    </span>
                    <div className="overflow-x-auto border-y border-charcoal/20">
                      <table className="w-full text-left border-collapse min-w-[540px]">
                        <thead>
                          <tr className="border-b border-charcoal/15 bg-light-surface-container-low">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="py-3.5 px-4 font-label text-[11px] uppercase tracking-[0.75px] font-medium text-charcoal whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr
                              key={row[0]}
                              className="border-b border-charcoal/10 last:border-b-0"
                            >
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={`${row[0]}-${cellIdx}`}
                                  className={`py-4 px-4 font-body text-[13.5px] leading-[21px] tabular-nums ${
                                    cellIdx === 0
                                      ? 'font-medium text-charcoal'
                                      : 'text-light-on-surface-variant'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Mid-Essay Editorial Reference Plate */}
                {sectionIndex === 1 && inlineFeatureProduct && (
                  <figure className="my-4 flex flex-col gap-3">
                    <AppLink
                      route={{ page: 'product', productId: inlineFeatureProduct.id }}
                      onNavigate={onNavigate}
                      className="group block aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low"
                      aria-label={`View ${inlineFeatureProduct.name}`}
                    >
                      <ResilientImage
                        src={inlineFeatureProduct.image}
                        alt={inlineFeatureProduct.imageAlt}
                        fallbackLabel={inlineFeatureProduct.name}
                        className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                      />
                    </AppLink>
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-3 pt-1">
                      <span className="font-body text-[12.5px] leading-[19px] text-light-on-surface-variant italic">
                        In the Collection — {inlineFeatureProduct.name} ({inlineFeatureProduct.refId})
                      </span>
                      <AppLink
                        route={{ page: 'product', productId: inlineFeatureProduct.id }}
                        onNavigate={onNavigate}
                        className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap"
                      >
                        <span>View Piece</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </AppLink>
                    </figcaption>
                  </figure>
                )}

                {section.listItems && (
                  <div className="pt-2 flex flex-col gap-3.5">
                    {section.listTitle && (
                      <h3 className="font-label text-[11.5px] uppercase tracking-[0.9px] font-medium text-light-primary">
                        {section.listTitle}
                      </h3>
                    )}
                    <ol className="flex flex-col divide-y divide-charcoal/12 border-y border-charcoal/12">
                      {section.listItems.map((item, idx) => (
                        <li key={item} className="py-4 flex items-baseline gap-4">
                          <span className="font-mono text-[11.5px] text-light-primary tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-body text-[15px] leading-[25px] text-charcoal/90">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            ))}

            <ShareBar
              layout="inline"
              title={article.title}
              urlPath={`/journal/${article.id}`}
              imagePath={article.coverImage}
              description={article.excerpt}
            />
          </div>

          {/* Sticky Editorial Margin Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-9">
            <ShareBar
              layout="rail"
              title={article.title}
              urlPath={`/journal/${article.id}`}
              imagePath={article.coverImage}
              description={article.excerpt}
            />

            {/* Essay Contents */}
            <div className="pb-7 border-b border-charcoal/12 flex flex-col gap-3.5">
              <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                In This Essay
              </span>
              <nav aria-label="Essay sections" className="flex flex-col gap-2.5">
                {article.sections.map((section, idx) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className="text-left flex items-baseline gap-3 font-body text-[14px] leading-[21px] text-light-on-surface-variant hover:text-charcoal transition-colors"
                  >
                    <span className="font-mono text-[11px] text-light-primary tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{section.heading}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Technical Material Reference */}
            <div className="pb-7 border-b border-charcoal/12 flex flex-col gap-3.5">
              <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Material Reference
              </span>
              <dl className="flex flex-col gap-3">
                {article.keyNotes.map((note) => (
                  <div
                    key={note.label}
                    className="flex items-baseline justify-between gap-4 border-b border-charcoal/10 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-body text-[13px] text-light-on-surface-variant">
                      {note.label}
                    </dt>
                    <dd className="font-mono text-[11.5px] text-charcoal text-right tabular-nums">
                      {note.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Referenced NESTORA Pieces */}
            {relatedProducts.length > 0 && (
              <div className="flex flex-col gap-4">
                <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  Referenced Pieces
                </span>
                <div className="flex flex-col divide-y divide-charcoal/12 border-y border-charcoal/12">
                  {relatedProducts.map((product) => (
                    <AppLink
                      key={product.id}
                      route={{ page: 'product', productId: product.id }}
                      onNavigate={onNavigate}
                      className="group flex items-center gap-4 text-left py-3.5 hover:opacity-90 transition-opacity"
                    >
                      <div className="w-20 aspect-[4/3] overflow-hidden bg-light-surface-container-low shrink-0">
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[17px] leading-[22px] text-charcoal truncate group-hover:text-light-primary transition-colors">
                          {product.name}
                        </p>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.4px] text-light-on-surface-variant tabular-nums mt-1">
                          {product.category} · {product.refId}
                        </p>
                      </div>
                    </AppLink>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </article>

      {/* Continue Reading Band */}
      <section className="py-16 md:py-24 bg-light-surface-container-low border-t border-charcoal/12">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-charcoal/12">
            <div>
              <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                Continue Reading
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] font-normal text-charcoal mt-1">
                More from the Journal
              </h2>
            </div>
            <AppLink
              route={{ page: 'blog' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 font-label text-[11.5px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
            >
              <span>All Essays</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-12 items-stretch">
            {otherArticles.map((item) => (
              <AppLink
                key={item.id}
                route={{ page: 'article', articleId: item.id }}
                onNavigate={(next) => {
                  if (next.page === 'article') onSelectArticle(next.articleId);
                  else onNavigate(next);
                }}
                className="group text-left flex flex-col h-full"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <ResilientImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover object-center transform-gpu transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] text-light-primary">
                      {item.issue} · {item.category} · {item.readTime}
                    </span>
                    <h3 className="font-display text-[23px] leading-[31px] font-normal text-charcoal group-hover:text-light-primary transition-colors text-balance">
                      {item.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums pt-3 border-t border-charcoal/12">
                    {item.author} · {item.publishedAt}
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
