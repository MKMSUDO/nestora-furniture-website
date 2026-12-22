import { ArrowUp } from 'lucide-react';
import type { AppRoute } from '../data/catalogue';
import { BRAND_PROFILE, SOCIAL_PROFILES } from '../data/brand';
import { AppLink } from './AppLink';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#12100E] text-off-white pt-16 pb-8 border-t border-sand-beige/25">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-off-white/15">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="text-left font-display text-[28px] leading-[36px] tracking-widest uppercase text-off-white w-fit"
            >
              {BRAND_PROFILE.name}
            </AppLink>
            <p className="font-body text-[14px] leading-[22px] text-warm-ivory/80 max-w-xs">
              {BRAND_PROFILE.tagline}. {BRAND_PROFILE.description}
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2">
            <span className="font-label text-[12px] leading-4 uppercase tracking-[0.8px] text-sand-beige mb-1 font-medium">
              Navigation
            </span>
            <AppLink
              route={{ page: 'home' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Home
            </AppLink>
            <AppLink
              route={{ page: 'collection', initialCategory: 'all' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Our Collection
            </AppLink>
            <AppLink
              route={{ page: 'blog' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Journal
            </AppLink>
            <AppLink
              route={{ page: 'about' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              About Us
            </AppLink>
            <AppLink
              route={{ page: 'contact' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Contact Us
            </AppLink>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-label text-[12px] leading-4 uppercase tracking-[0.8px] text-sand-beige mb-1 font-medium">
              Collections
            </span>
            <AppLink
              route={{ page: 'room', category: 'Living Room' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Living Room Furniture
            </AppLink>
            <AppLink
              route={{ page: 'room', category: 'Bedroom' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Bedroom Furniture
            </AppLink>
            <AppLink
              route={{ page: 'room', category: 'Dining' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Dining Room Furniture
            </AppLink>
            <AppLink
              route={{ page: 'room', category: 'Home Décor' }}
              onNavigate={onNavigate}
              className="text-left w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              Home Décor
            </AppLink>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="font-label text-[12px] leading-4 uppercase tracking-[0.8px] text-sand-beige mb-1 font-medium">
              Atelier &amp; Enquiries
            </span>
            <a
              href={`mailto:${BRAND_PROFILE.email}`}
              className="w-fit font-body text-[14px] leading-[22px] text-warm-ivory/80 hover:text-off-white transition-colors"
            >
              {BRAND_PROFILE.email}
            </a>
            <p className="font-body text-[14px] leading-[22px] text-warm-ivory/80 tabular-nums">
              {BRAND_PROFILE.phoneDisplay}
            </p>
            <p className="font-body text-[14px] leading-[22px] text-warm-ivory/80">
              {BRAND_PROFILE.address.street}, {BRAND_PROFILE.address.city}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
              {SOCIAL_PROFILES.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={
                    profile.isPlaceholder
                      ? `${profile.label} placeholder URL — replace with live ${BRAND_PROFILE.name} account`
                      : `${BRAND_PROFILE.name} on ${profile.label}`
                  }
                  aria-label={
                    profile.isPlaceholder
                      ? `${BRAND_PROFILE.name} on ${profile.label} (placeholder profile)`
                      : `${BRAND_PROFILE.name} on ${profile.label}`
                  }
                  className="font-label text-[12px] leading-4 uppercase tracking-[0.8px] text-warm-ivory hover:text-sand-beige transition-colors whitespace-nowrap shrink-0"
                >
                  {profile.label}
                </a>
              ))}
            </div>
            <p className="font-body text-[11px] leading-[16px] text-warm-ivory/50 pt-0.5">
              Placeholder social profiles &amp; contact details
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12px] leading-[18px] text-warm-ivory/70">
            © 2026 {BRAND_PROFILE.legalName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-label text-[12px] leading-4 uppercase tracking-[0.8px] text-warm-ivory hover:text-sand-beige transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
