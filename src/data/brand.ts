export interface SocialProfile {
  id: 'instagram' | 'facebook' | 'pinterest' | 'linkedin';
  label: string;
  url: string;
  handle: string;
  isPlaceholder: boolean;
}

export const BRAND_PROFILE = {
  name: 'NESTORA',
  legalName: 'NESTORA Studio',
  tagline: 'Designed for the Way You Live',
  industry: 'Contemporary Furniture & Architectural Home Décor',
  description:
    'Contemporary architectural furniture and home décor crafted to order in solid European timbers, natural stone, and tactile Belgian textiles for enduring residential spaces.',
  email: 'hello@nestora-atelier.com',
  phoneDisplay: '+1 (212) 555-0194',
  phoneSchema: '+1-212-555-0194',
  address: {
    street: '412 Mercer Street, Suite 3B',
    city: 'New York',
    region: 'NY',
    postalCode: '10012',
    country: 'US',
    formatted: '412 Mercer Street, Suite 3B, New York, NY 10012',
  },
  hours: 'Tuesday – Saturday, 10:00 – 18:00',
  hoursNote: 'Private Monday appointments on request',
  contactIsPlaceholder: true,
} as const;

/**
 * Placeholder social media profile URLs for off-page SEO readiness.
 * Replace each URL and handle with verified live NESTORA accounts and set
 * isPlaceholder to false once the profiles are published.
 */
export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/nestora.studio.placeholder/',
    handle: '@nestora.studio',
    isPlaceholder: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/nestora.studio.placeholder/',
    handle: 'NESTORA Studio',
    isPlaceholder: true,
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    url: 'https://www.pinterest.com/nestorastudioplaceholder/',
    handle: 'NESTORA Studio',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/nestora-studio-placeholder/',
    handle: 'NESTORA Studio',
    isPlaceholder: true,
  },
];
