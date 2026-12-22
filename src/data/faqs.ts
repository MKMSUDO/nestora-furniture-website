import type { AppRoute, Category, Product } from './catalogue';

export interface FaqItem {
  question: string;
  answer: string;
  link?: {
    label: string;
    route: AppRoute;
  };
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What defines NESTORA contemporary furniture?',
    answer:
      'NESTORA designs architectural residential furniture in solid walnut, European oak, honed Roman travertine, Belgian linen, and translucent alabaster. Every edition prioritizes calm proportion, mechanical joinery, and honest natural finishes that mature over decades.',
    link: { label: 'Explore Our Collection', route: { page: 'collection', initialCategory: 'all' } },
  },
  {
    question: 'Are NESTORA pieces made to order or held in stock?',
    answer:
      'All fifteen core pieces are produced to order in small family-owned workshops across Northern Italy, Denmark, Belgium, Portugal, and Spain. This avoids overproduction and lets clients specify approved timber, stone, and upholstery pairings for their residence.',
    link: { label: 'Read About Our Workshops', route: { page: 'about' } },
  },
  {
    question: 'Can I request material samples before ordering furniture?',
    answer:
      'Yes. Private clients and interior architects can request curated sample boxes containing oiled walnut and oak timber blocks, honed travertine tiles, and Belgian linen swatches directly from our New York studio.',
    link: { label: 'Request Sample Box', route: { page: 'contact', prefillSubject: 'Material Sample Box Request' } },
  },
];

export const COLLECTION_FAQS: FaqItem[] = [
  {
    question: 'How do I filter the modern furniture catalogue by material or style?',
    answer:
      'Use the search and filter toolbar above the grid to narrow pieces by solid walnut, European oak, honed travertine, Belgian linen, or alabaster—as well as colour tone and architectural, minimalist, or sculptural style.',
  },
  {
    question: 'Is this website an online store or a digital product catalogue?',
    answer:
      'NESTORA is a digital product catalogue for residential and trade specification rather than an instant-checkout store. Save preferred pieces to your shortlist to request tailored pricing, finish availability, and current production lead times.',
    link: { label: 'Contact Our Atelier', route: { page: 'contact', prefillSubject: 'Product Quote & Lead Time' } },
  },
  {
    question: 'Which rooms are covered in the NESTORA collection?',
    answer:
      'Our permanent index spans four core residential environments: living room furniture, bedroom furniture, dining room furniture, and contemporary home décor including alabaster lighting and standing mirrors.',
    link: { label: 'Browse Living Room Furniture', route: { page: 'room', category: 'Living Room' } },
  },
];

export const ROOM_FAQS: Record<Category, FaqItem[]> = {
  'Living Room': [
    {
      question: 'How should I pair living room furniture finishes in a neutral space?',
      answer:
        'Combine one luminous envelope tone such as Belgian linen or warm ivory bouclé with a natural mid-tone timber like European oak, anchored by darker walnut or honed travertine to prevent the room from looking flat under daylight.',
      link: { label: 'Read Living Room Proportion Guide', route: { page: 'article', articleId: 'proportion-of-calm-living-rooms' } },
    },
    {
      question: 'What spacing works best between a sofa and travertine coffee table?',
      answer:
        'Leave 40 to 45 centimeters between the front edge of your sofa and the coffee table so guests can reach comfortably without crowding legroom, and preserve roughly 90 centimeters along primary walkways.',
    },
  ],
  Bedroom: [
    {
      question: 'What materials create the calmest bedroom furniture palette?',
      answer:
        'Matte oiled European oak, undyed raw linen wardrobe panels, and soft ivory upholstered headboards reduce harsh light reflection and absorb ambient sound for a restful sleeping environment.',
      link: { label: 'Browse All Bedroom Pieces', route: { page: 'room', category: 'Bedroom' } },
    },
    {
      question: 'Can bedroom furniture dimensions or upholstery be customized?',
      answer:
        'Yes. Contact our studio team with your mattress dimensions, room floor plan, and preferred timber or linen pairing to discuss trade customization and lead times.',
      link: { label: 'Send a Specification Enquiry', route: { page: 'contact', prefillSubject: 'Trade & Architectural Project' } },
    },
  ],
  Dining: [
    {
      question: 'Should I choose solid walnut or European oak for a dining table?',
      answer:
        'European white oak offers slightly higher surface indentation resistance and a crisp pale tone, while American black walnut delivers deeper espresso-chocolate grain that softens gently toward amber in natural light.',
      link: { label: 'Read European Timber Guide', route: { page: 'article', articleId: 'european-timber-craft-joinery' } },
    },
    {
      question: 'How do I care for honed travertine sideboards and oiled dining tables?',
      answer:
        'Dust weekly with a dry soft cloth, wipe spills promptly using pH-neutral cleanser, avoid silicone polishes, and refresh oiled wood or unfilled travertine with a breathable matte sealer every 12 to 18 months.',
    },
  ],
  'Home Décor': [
    {
      question: 'Why does NESTORA use natural alabaster for lamps and sconces?',
      answer:
        'Hand-turned Aragonese alabaster acts as a natural mineral diffuser. Unlike painted glass, each stone vessel reveals unique amber-ivory veining that softens 2700K LED light into a warm architectural glow.',
      link: { label: 'Explore Material Notes', route: { page: 'article', articleId: 'living-with-honed-travertine' } },
    },
    {
      question: 'Where should a full-length arched mirror be placed for better daylight?',
      answer:
        'Angle the mirror obliquely adjacent to a window rather than directly opposite glare sources. This pulls natural northern light deeper into shadowed corners while keeping the oak silhouette calm and grounded.',
    },
  ],
};

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'Where is NESTORA premium furniture manufactured?',
    answer:
      'We partner directly with specialist workshops across Northern Italy for stone and dining cabinetry, Denmark for linen upholstery and oak joinery, Belgium for flax textiles, Portugal for bronze detailing, and Spain for hand-turned alabaster.',
  },
  {
    question: 'Do you support interior designers, architects, and trade projects?',
    answer:
      'Yes. Our New York atelier provides CAD references, curated material swatch boxes, trade pricing schedules, and white-glove residential delivery coordination across North America and Europe.',
    link: { label: 'Schedule a Studio Consultation', route: { page: 'contact', prefillSubject: 'Trade & Architectural Project' } },
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'Do I need an appointment to visit the Mercer Street showroom?',
    answer:
      'Walk-in guests are welcome Tuesday through Saturday from 10:00 to 18:00. We recommend scheduling a private appointment for full-room finish reviews, Monday viewings, or trade sample consultations.',
    link: { label: 'Learn About Our Atelier', route: { page: 'about' } },
  },
  {
    question: 'How quickly does NESTORA respond to product quotes and enquiries?',
    answer:
      'Our studio team responds to all quote requests, finish questions, and lead-time enquiries within one business day.',
    link: { label: 'Browse Our Collection', route: { page: 'collection', initialCategory: 'all' } },
  },
];

export function buildProductFaqs(product: Product): FaqItem[] {
  const finishNames = product.finishes.map((f) => f.name).join(' and ');
  return [
    {
      question: `Where is the ${product.name} crafted and what is the lead time?`,
      answer: `The ${product.name} (${product.refId}) is made to order in ${product.origin}. Standard workshop production and white-glove delivery lead time is ${product.leadTime}.`,
      link: { label: 'Request Lead Time & Quote', route: { page: 'contact', prefillSubject: `${product.name} (${product.refId})` } },
    },
    {
      question: `Which finishes are available for the ${product.name}?`,
      answer:
        product.finishes.length > 1
          ? `This piece is currently shown in ${finishNames}. Swatch samples are available through our New York atelier prior to specification.`
          : `This piece is offered in ${finishNames}. Contact our studio to review companion material pairings across our ${product.category} collection.`,
      link: { label: `View All ${product.category}`, route: { page: 'room', category: product.category } },
    },
    {
      question: `How should I care for the ${product.name}?`,
      answer: product.care,
    },
  ];
}
