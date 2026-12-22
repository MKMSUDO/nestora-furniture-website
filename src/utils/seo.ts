import {
  ABOUT_HERO_IMAGE,
  HERO_LIVING_ROOM_IMAGE,
  HOME_HERO_IMAGE,
  PRODUCTS,
  ROOM_METADATA,
  type AppRoute,
  type Category,
} from '../data/catalogue';
import { JOURNAL_ARTICLES, JOURNAL_HERO_IMAGE } from '../data/journal';
import { BRAND_PROFILE, SOCIAL_PROFILES } from '../data/brand';
import type { FaqItem } from '../data/faqs';

const ROOM_SLUGS: Record<Category, string> = {
  'Living Room': 'living-room',
  Bedroom: 'bedroom',
  Dining: 'dining',
  'Home Décor': 'home-decor',
};

const SLUG_TO_ROOM: Record<string, Category> = {
  'living-room': 'Living Room',
  bedroom: 'Bedroom',
  dining: 'Dining',
  'home-decor': 'Home Décor',
};

export function getProductPath(productId: string): string {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) {
    return `/${ROOM_SLUGS[product.category]}/${product.id}`;
  }
  return `/product/${productId}`;
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/home';
    case 'collection':
      if (route.initialCategory && route.initialCategory !== 'all') {
        return `/${ROOM_SLUGS[route.initialCategory]}`;
      }
      return '/collection';
    case 'room':
      return `/${ROOM_SLUGS[route.category]}`;
    case 'product':
      return getProductPath(route.productId);
    case 'blog':
      return '/journal';
    case 'article':
      return `/journal/${route.articleId}`;
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
  }
}

export function pathToRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/collection') {
    return { page: 'collection', initialCategory: 'all' };
  }
  if (clean === '/home') {
    return { page: 'home' };
  }
  if (clean === '/about') {
    return { page: 'about' };
  }
  if (clean === '/contact') {
    return { page: 'contact' };
  }
  if (clean === '/journal') {
    return { page: 'blog' };
  }

  const withoutLead = clean.replace(/^\/+/, '');
  if (SLUG_TO_ROOM[withoutLead]) {
    return { page: 'room', category: SLUG_TO_ROOM[withoutLead] };
  }

  if (withoutLead.startsWith('product/')) {
    const productId = withoutLead.slice('product/'.length);
    if (PRODUCTS.some((p) => p.id === productId)) {
      return { page: 'product', productId };
    }
  }

  const slashIdx = withoutLead.indexOf('/');
  if (slashIdx > 0) {
    const sectionSlug = withoutLead.slice(0, slashIdx);
    const itemSlug = withoutLead.slice(slashIdx + 1);
    if (SLUG_TO_ROOM[sectionSlug]) {
      const matched = PRODUCTS.find(
        (p) => p.id === itemSlug && ROOM_SLUGS[p.category] === sectionSlug
      );
      if (matched) {
        return { page: 'product', productId: matched.id };
      }
    }
  }

  if (withoutLead.startsWith('journal/')) {
    const articleId = withoutLead.slice('journal/'.length);
    if (JOURNAL_ARTICLES.some((a) => a.id === articleId)) {
      return { page: 'article', articleId };
    }
  }

  return { page: 'collection', initialCategory: 'all' };
}

export interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt?: string;
}

function truncateMetaDescription(text: string, maxLen = 158): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-–—\s(]+$/, '');
  return `${base}…`;
}

const ROOM_SEO: Record<Category, { title: string; description: string }> = {
  'Living Room': {
    title: 'Living Room Furniture — Sofas, Chairs & Tables | NESTORA',
    description:
      'Explore NESTORA living room furniture crafted in Belgian linen, solid walnut, and honed Roman travertine. Contemporary sofas, lounge chairs, and coffee tables.',
  },
  Bedroom: {
    title: 'Bedroom Furniture — Beds, Wardrobes & Tables | NESTORA',
    description:
      'Discover serene bedroom furniture from NESTORA, including solid walnut platform beds, oak and linen wardrobes, and travertine-inlaid bedside tables.',
  },
  Dining: {
    title: 'Dining Room Furniture — Wood Tables & Seating | NESTORA',
    description:
      'Shop architectural dining room furniture built to order. Solid walnut and European oak dining tables, steam-bent chairs, and travertine sideboards.',
  },
  'Home Décor': {
    title: 'Home Décor — Alabaster Lighting & Mirrors | NESTORA',
    description:
      'Refined contemporary home décor by NESTORA. Hand-turned Aragonese alabaster lamps, wall sconces, travertine plinths, and slim oak standing mirrors.',
  },
};

export function getSeoMeta(route: AppRoute): SeoMeta {
  switch (route.page) {
    case 'home':
      return {
        title: 'NESTORA — Premium Contemporary Furniture & Home Décor',
        description:
          'Discover NESTORA modern furniture crafted to order in solid walnut, European oak, honed travertine, and Belgian linen. Browse curated rooms and studio essays.',
        canonicalPath: '/home',
        ogType: 'website',
        ogImage: HOME_HERO_IMAGE,
      };
    case 'collection':
      return {
        title: 'Our Collection — Modern Furniture Catalogue | NESTORA',
        description:
          'Browse the complete NESTORA premium furniture catalogue of 15 made-to-order pieces for living room, bedroom, dining room, and home décor interiors.',
        canonicalPath: '/collection',
        ogType: 'website',
        ogImage: HERO_LIVING_ROOM_IMAGE,
      };
    case 'room': {
      const meta = ROOM_SEO[route.category];
      return {
        title: meta.title,
        description: meta.description,
        canonicalPath: `/${ROOM_SLUGS[route.category]}`,
        ogType: 'website',
        ogImage: ROOM_METADATA[route.category].heroImage,
      };
    }
    case 'product': {
      const product = PRODUCTS.find((p) => p.id === route.productId) ?? PRODUCTS[0];
      const title = `${product.name} — ${product.category} | NESTORA`;
      const rawDesc = `${product.name}: ${product.shortDescription} ${product.origin} with ${product.materials.join(', ')}.`;
      return {
        title: title.length > 65 ? `${product.name} | NESTORA` : title,
        description: truncateMetaDescription(rawDesc, 158),
        canonicalPath: getProductPath(product.id),
        ogType: 'website',
        ogImage: product.image,
        ogImageAlt: product.imageAlt,
      };
    }
    case 'blog':
      return {
        title: 'Journal — Material, Architecture & Craft Essays | NESTORA',
        description:
          'Read long-form essays from NESTORA on living with honed travertine, designing calm living rooms, and European solid walnut and oak joinery.',
        canonicalPath: '/journal',
        ogType: 'website',
        ogImage: JOURNAL_HERO_IMAGE,
      };
    case 'article': {
      const article =
        JOURNAL_ARTICLES.find((a) => a.id === route.articleId) ?? JOURNAL_ARTICLES[0];
      const shortTitle = article.title.split(':')[0];
      return {
        title: `${shortTitle} — NESTORA Journal`,
        description: truncateMetaDescription(article.excerpt, 158),
        canonicalPath: `/journal/${article.id}`,
        ogType: 'article',
        ogImage: article.coverImage,
        ogImageAlt: article.coverAlt,
      };
    }
    case 'about':
      return {
        title: 'About Us — Atelier Craft & Story | NESTORA',
        description:
          'Learn how NESTORA partners with European workshops across Italy, Denmark, Belgium, Portugal, and Spain to build enduring contemporary furniture to order.',
        canonicalPath: '/about',
        ogType: 'website',
        ogImage: ABOUT_HERO_IMAGE,
      };
    case 'contact':
      return {
        title: 'Contact & New York Showroom Enquiries | NESTORA',
        description:
          'Contact the NESTORA New York atelier on Mercer Street to request material sample boxes, trade quotes, custom finishes, or private showroom viewings.',
        canonicalPath: '/contact',
        ogType: 'website',
        ogImage: HOME_HERO_IMAGE,
      };
  }
}

export function buildStructuredData(
  route: AppRoute,
  meta: SeoMeta,
  origin: string,
  faqs?: FaqItem[]
): Record<string, unknown> {
  const canonicalUrl = `${origin}${meta.canonicalPath}`;
  const verifiedSameAs = SOCIAL_PROFILES.filter((p) => !p.isPlaceholder).map((p) => p.url);
  const orgNode: Record<string, unknown> = {
    '@type': 'Organization',
    name: BRAND_PROFILE.name,
    legalName: BRAND_PROFILE.legalName,
    description: BRAND_PROFILE.description,
    url: origin,
    email: BRAND_PROFILE.email,
    telephone: BRAND_PROFILE.phoneSchema,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_PROFILE.address.street,
      addressLocality: BRAND_PROFILE.address.city,
      addressRegion: BRAND_PROFILE.address.region,
      postalCode: BRAND_PROFILE.address.postalCode,
      addressCountry: BRAND_PROFILE.address.country,
    },
    ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
  };

  const graph: Record<string, unknown>[] = [orgNode];

  if (route.page === 'product') {
    const product = PRODUCTS.find((p) => p.id === route.productId) ?? PRODUCTS[0];
    graph.push({
      '@type': 'Product',
      name: product.name,
      sku: product.refId,
      category: product.category,
      description: product.fullDescription,
      image: `${origin}${product.image}`,
      material: product.materialsList.join(', '),
      brand: { '@type': 'Brand', name: 'NESTORA' },
      url: canonicalUrl,
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Our Collection', item: `${origin}/collection` },
        {
          '@type': 'ListItem',
          position: 2,
          name: product.category,
          item: `${origin}/${ROOM_SLUGS[product.category]}`,
        },
        { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
      ],
    });
  } else if (route.page === 'article') {
    const article =
      JOURNAL_ARTICLES.find((a) => a.id === route.articleId) ?? JOURNAL_ARTICLES[0];
    graph.push({
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: `${origin}${article.coverImage}`,
      articleSection: article.category,
      author: { '@type': 'Person', name: article.author },
      publisher: { '@type': 'Organization', name: BRAND_PROFILE.name },
      datePublished: article.publishedIso,
      mainEntityOfPage: canonicalUrl,
    });
  } else {
    graph.push({
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: canonicalUrl,
      isPartOf: { '@type': 'WebSite', name: 'NESTORA', url: origin },
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyDocumentSeo(route: AppRoute, faqs?: FaqItem[]) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const meta = getSeoMeta(route);
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${meta.canonicalPath}`;
  const ogImageUrl = meta.ogImage.startsWith('http') ? meta.ogImage : `${origin}${meta.ogImage}`;

  document.title = meta.title;

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  if (meta.ogImageAlt) {
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);
    setMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.ogImageAlt);
  } else {
    document.head.querySelector('meta[property="og:image:alt"]')?.remove();
    document.head.querySelector('meta[name="twitter:image:alt"]')?.remove();
  }
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', BRAND_PROFILE.name);
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

  if (route.page === 'article') {
    const article =
      JOURNAL_ARTICLES.find((a) => a.id === route.articleId) ?? JOURNAL_ARTICLES[0];
    setMetaTag('meta[property="article:published_time"]', 'property', 'article:published_time', article.publishedIso);
    setMetaTag('meta[property="article:author"]', 'property', 'article:author', article.author);
    setMetaTag('meta[property="article:section"]', 'property', 'article:section', article.category);
  } else {
    ['article:published_time', 'article:author', 'article:section'].forEach((prop) => {
      document.head.querySelector(`meta[property="${prop}"]`)?.remove();
    });
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  let jsonLd = document.head.querySelector<HTMLScriptElement>('#nestora-jsonld');
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.id = 'nestora-jsonld';
    jsonLd.type = 'application/ld+json';
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(buildStructuredData(route, meta, origin, faqs));
}
