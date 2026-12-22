export type Category = 'Living Room' | 'Bedroom' | 'Dining' | 'Home Décor';

export type MaterialFilter = 'Walnut' | 'Oak' | 'Travertine' | 'Linen' | 'Alabaster';

export type ColourFilter = 'Warm Ivory' | 'Sand Beige' | 'Walnut Brown' | 'Charcoal';

export type StyleFilter = 'Architectural' | 'Minimalist' | 'Sculptural';

export type AppRoute =
  | { page: 'home' }
  | { page: 'collection'; initialCategory?: Category | 'all' }
  | { page: 'room'; category: Category }
  | { page: 'product'; productId: string }
  | { page: 'about' }
  | { page: 'blog' }
  | { page: 'article'; articleId: string }
  | { page: 'contact'; prefillSubject?: string; prefillNotes?: string };

export interface FinishOption {
  name: string;
  swatch: string;
  note: string;
  image?: string;
}

export interface Product {
  id: string;
  refId: string;
  name: string;
  category: Category;
  material: MaterialFilter;
  materials: MaterialFilter[];
  colour: ColourFilter;
  style: StyleFilter;
  searchKeywords: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  price: number;
  dimensions: string;
  weight: string;
  leadTime: string;
  origin: string;
  materialsList: string[];
  care: string;
  finishes: FinishOption[];
}

export interface ShortlistItem {
  productId: string;
  finish: string;
  quantity: number;
}

export interface SavedEnquiry {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  subject: string;
  message: string;
}

import heroLivingRoomAsset from '../assets/images/hero_nestora_living_1797823733930.webp';

export const HERO_LIVING_ROOM_IMAGE = heroLivingRoomAsset;

export const HOME_HERO_IMAGE =
  '/src/assets/images/home_editorial_hero_1797823899212.webp';

export const ABOUT_HERO_IMAGE =
  '/src/assets/images/about_atelier_hero_1797823901323.webp';

export const MATERIAL_OPTIONS: { value: MaterialFilter; label: string }[] = [
  { value: 'Walnut', label: 'Solid Walnut' },
  { value: 'Oak', label: 'European Oak' },
  { value: 'Travertine', label: 'Honed Travertine' },
  { value: 'Linen', label: 'Belgian Linen' },
  { value: 'Alabaster', label: 'Alabaster & Stone' },
];

export const COLOUR_OPTIONS: { value: ColourFilter; label: string }[] = [
  { value: 'Warm Ivory', label: 'Warm Ivory' },
  { value: 'Sand Beige', label: 'Sand Beige' },
  { value: 'Walnut Brown', label: 'Walnut Brown' },
  { value: 'Charcoal', label: 'Charcoal' },
];

export const STYLE_OPTIONS: { value: StyleFilter; label: string }[] = [
  { value: 'Architectural', label: 'Architectural' },
  { value: 'Minimalist', label: 'Minimalist' },
  { value: 'Sculptural', label: 'Sculptural' },
];

export const CATEGORIES: Category[] = ['Living Room', 'Bedroom', 'Dining', 'Home Décor'];

export const PRODUCTS: Product[] = [
  {
    id: 'sorensen-linen-sofa',
    refId: 'NST-LR-014',
    name: 'Sorensen Linen Sofa',
    category: 'Living Room',
    material: 'Linen',
    materials: ['Linen', 'Oak'],
    colour: 'Warm Ivory',
    style: 'Minimalist',
    searchKeywords: 'Sorensen Linen Sofa NST-LR-014 Living Room Oak Linen',
    shortDescription:
      'Low-profile three-seater upholstered in Belgian oatmeal linen over a solid European oak plinth.',
    fullDescription:
      'Conceived as an understated anchor for calm living spaces, the Sorensen Linen Sofa pairs generous feather-wrapped seat cushions with a recessed architectural plinth of kiln-dried European oak. Tailored double-needle seams define its serene silhouette, while removable slipcovers preserve effortless longevity.',
    image: '/src/assets/images/prod_sorensen_sofa_1797823732225.webp',
    imageAlt: 'Sorensen Linen Sofa upholstered in Belgian oatmeal linen over a solid oak plinth',
    price: 4850,
    dimensions: '248 W × 102 D × 72 H cm (Seat H 41 cm)',
    weight: '86 kg',
    leadTime: '8–10 weeks made to order',
    origin: 'Crafted in Northern Italy',
    materialsList: [
      '100% heavy-weave Belgian flax linen (580 gsm)',
      'Kiln-dried solid European oak plinth',
      'RDS-certified down & natural latex core',
    ],
    care: 'Vacuum gently with a soft brush attachment. Professional dry cleaning recommended for removable covers.',
    finishes: [
      { name: 'Oatmeal Linen / Natural Oak', swatch: '#DDD4C5', note: 'Signature weave' },
      {
        name: 'Warm Ivory / Smoked Oak',
        swatch: '#EFEAE1',
        note: 'Light matte tone',
        image: '/src/assets/images/sorensen_ivory_smoked_1797824985877.webp',
      },
      {
        name: 'Sandstone Bouclé / Walnut',
        swatch: '#B69B7D',
        note: 'Tactile loop',
        image: '/src/assets/images/sorensen_sandstone_walnut_1797824985903.webp',
      },
    ],
  },
  {
    id: 'kanso-lounge-chair',
    refId: 'NST-LR-022',
    name: 'Kanso Lounge Chair',
    category: 'Living Room',
    material: 'Walnut',
    materials: ['Walnut', 'Linen'],
    colour: 'Sand Beige',
    style: 'Sculptural',
    searchKeywords: 'Kanso Lounge Chair NST-LR-022 Living Room Walnut Boucle',
    shortDescription: 'Sculpted solid American walnut frame paired with sand bouclé cushions.',
    fullDescription:
      'Named for quiet simplicity, the Kanso Lounge Chair balances continuous hand-sanded timber curves against deeply pitched upholstered seating. Every joint is shaped without visible fasteners, inviting tactile appreciation from every angle in a room.',
    image: '/src/assets/images/prod_kanso_chair_1797823734095.webp',
    imageAlt: 'Kanso Lounge Chair with sculpted American walnut frame and sand bouclé cushions',
    price: 2180,
    dimensions: '76 W × 81 D × 73 H cm (Seat H 40 cm)',
    weight: '18 kg',
    leadTime: '6–8 weeks made to order',
    origin: 'Crafted in Portugal',
    materialsList: [
      'FSC-certified solid American black walnut',
      'Wool-cotton sand bouclé upholstery',
      'Hand-rubbed plant-based matte oil finish',
    ],
    care: 'Dust timber frame with a dry lint-free cloth. Blot fabric spills promptly with a damp cloth.',
    finishes: [
      { name: 'Sand Bouclé / Natural Walnut', swatch: '#C8B59B', note: 'Warm tactile weave' },
      {
        name: 'Espresso Wool / Dark Walnut',
        swatch: '#4B3C31',
        note: 'Deep tone',
        image: '/src/assets/images/kanso_espresso_walnut_1797824986244.webp',
      },
    ],
  },
  {
    id: 'monolith-travertine-table',
    refId: 'NST-LR-031',
    name: 'Monolith Travertine Table',
    category: 'Living Room',
    material: 'Travertine',
    materials: ['Travertine'],
    colour: 'Sand Beige',
    style: 'Architectural',
    searchKeywords: 'Monolith Travertine Table NST-LR-031 Living Room Travertine Stone',
    shortDescription:
      'Honed Roman travertine coffee table resting on twin architectural drum pedestals.',
    fullDescription:
      'Quarried outside Tivoli, Italy, each Monolith Travertine Table celebrates organic linear veining across an expansive low-slung slab. Twin cylindrical pedestals anchor the composition with sculptural weight while keeping floor circulation visually light.',
    image: '/src/assets/images/prod_monolith_table_1797823735232.webp',
    imageAlt: 'Monolith Travertine coffee table with twin cylindrical stone pedestals',
    price: 3420,
    dimensions: '140 W × 78 D × 32 H cm',
    weight: '94 kg',
    leadTime: '8–10 weeks made to order',
    origin: 'Quarried & finished in Tivoli, Italy',
    materialsList: [
      'Solid unfilled vein-cut Roman travertine',
      'Breathable matte stone impregnating sealer',
      'Concealed adjustable floor glides',
    ],
    care: 'Wipe with pH-neutral stone cleaner and soft cloth. Avoid acidic liquids and use coasters.',
    finishes: [
      { name: 'Roman Classico (Sand)', swatch: '#C9B8A3', note: 'Open natural pores' },
      {
        name: 'Silver Vein-Cut',
        swatch: '#9E978D',
        note: 'Cool mineral vein',
        image: '/src/assets/images/monolith_silver_travertine_1797824985550.webp',
      },
    ],
  },
  {
    id: 'fluted-walnut-credenza',
    refId: 'NST-LR-045',
    name: 'Fluted Walnut Credenza',
    category: 'Living Room',
    material: 'Walnut',
    materials: ['Walnut'],
    colour: 'Walnut Brown',
    style: 'Architectural',
    searchKeywords: 'Fluted Walnut Credenza NST-LR-045 Living Room Walnut TV Unit',
    shortDescription:
      'Low architectural media console with hand-milled fluted walnut doors and bronze legs.',
    fullDescription:
      'Precision-milled vertical fluting plays gently with daylight along the length of this low media console. Behind push-to-open timber doors lie adjustable ash shelving and discreet brass-lined cable pass-throughs tailored for contemporary living rooms.',
    image: '/src/assets/images/prod_fluted_credenza_1797832706251.webp',
    imageAlt: 'Fluted Walnut Credenza media console with bronze legs',
    price: 3890,
    dimensions: '210 W × 46 D × 56 H cm',
    weight: '72 kg',
    leadTime: '8–10 weeks made to order',
    origin: 'Crafted in Denmark',
    materialsList: [
      'Solid milled American walnut tambour fronts',
      'Hand-patinated cast bronze base',
      'Soft-close concealed European hardware',
    ],
    care: 'Dust following the vertical grain. Condition annually with natural hardwax oil.',
    finishes: [
      { name: 'Oiled Walnut / Aged Bronze', swatch: '#6F5440', note: 'Signature finish' },
    ],
  },
  {
    id: 'atelier-platform-bed',
    refId: 'NST-BD-008',
    name: 'Atelier Platform Bed',
    category: 'Bedroom',
    material: 'Walnut',
    materials: ['Walnut', 'Linen'],
    colour: 'Warm Ivory',
    style: 'Minimalist',
    searchKeywords: 'Atelier Platform Bed NST-BD-008 Bedroom Walnut Linen',
    shortDescription:
      'Grounded walnut frame with an enveloping warm ivory linen headboard and mortise joinery.',
    fullDescription:
      'Engineered to bring calm architectural proportion to the bedroom, the Atelier Platform Bed sets a solid walnut perimeter low to the floor beneath a softly cushioned linen headboard. Traditional mortise-and-tenon joinery keeps the frame quiet and rock solid.',
    image: '/src/assets/images/prod_atelier_bed_1797823733661.webp',
    imageAlt: 'Atelier Platform Bed in solid walnut with warm ivory linen headboard',
    price: 4200,
    dimensions: '198 W × 224 D × 96 H cm (Fits King mattress)',
    weight: '88 kg',
    leadTime: '8–12 weeks made to order',
    origin: 'Crafted in Northern Italy',
    materialsList: [
      'Solid American walnut frame with mortise joinery',
      'Belgian ivory linen upholstered headboard',
      'Breathable slatted birch support platform',
    ],
    care: 'Headboard cover unzips for dry cleaning. Wipe timber rails with a soft slightly damp cloth.',
    finishes: [
      { name: 'Warm Ivory Linen / Walnut', swatch: '#E9E1D5', note: 'Standard pairing' },
      {
        name: 'Oatmeal Bouclé / Natural Oak',
        swatch: '#D6C8B4',
        note: 'Lighter frame',
        image: '/src/assets/images/atelier_bed_natural_oak_1797824987420.webp',
      },
    ],
  },
  {
    id: 'vesper-linen-wardrobe',
    refId: 'NST-BD-015',
    name: 'Vesper Linen Wardrobe',
    category: 'Bedroom',
    material: 'Oak',
    materials: ['Oak', 'Linen'],
    colour: 'Sand Beige',
    style: 'Architectural',
    searchKeywords: 'Vesper Linen Wardrobe NST-BD-015 Bedroom Oak Linen',
    shortDescription:
      'Full-height European oak wardrobe featuring recessed woven linen panels and bronze pulls.',
    fullDescription:
      'Rather than visually dominating a sleeping space, the Vesper Linen Wardrobe softens vertical storage with stretched raw linen panels framed in quarter-sawn oak. Inside, cedar-lined drawers, brass hanging rails, and adjustable shelves organize daily garments with quiet order.',
    image: '/src/assets/images/prod_vesper_wardrobe_1797832707873.webp',
    imageAlt: 'Vesper Linen Wardrobe crafted from European oak with recessed woven linen doors',
    price: 5600,
    dimensions: '140 W × 60 D × 220 H cm',
    weight: '124 kg',
    leadTime: '10–12 weeks made to order',
    origin: 'Crafted in Belgium',
    materialsList: [
      'Quarter-sawn European oak frame & casing',
      'Tensioned raw Belgian linen door panels',
      'Machined unlacquered satin bronze pulls',
    ],
    care: 'Keep linen panels out of prolonged harsh sunlight. Dust wood and bronze surfaces softly.',
    finishes: [
      { name: 'Natural Oak / Raw Linen', swatch: '#C9B79C', note: 'Architectural matte' },
    ],
  },
  {
    id: 'sienna-oak-bedside-table',
    refId: 'NST-BD-021',
    name: 'Sienna Oak Bedside Table',
    category: 'Bedroom',
    material: 'Oak',
    materials: ['Oak', 'Travertine'],
    colour: 'Warm Ivory',
    style: 'Minimalist',
    searchKeywords: 'Sienna Oak Bedside Table NST-BD-021 Bedroom Oak Travertine',
    shortDescription:
      'Compact solid oak nightstand with a honed travertine top inlay and soft-close drawer.',
    fullDescription:
      'Designed as a serene companion to low platform beds, the Sienna Bedside Table pairs tactile warmth with practical protection via a flush-set honed travertine top. Finger-jointed drawer boxes glide effortlessly on concealed runners.',
    image: '/src/assets/images/prod_sienna_bedside_1797832706882.webp',
    imageAlt: 'Sienna Oak Bedside Table with honed travertine top inlay',
    price: 940,
    dimensions: '52 W × 42 D × 48 H cm',
    weight: '21 kg',
    leadTime: '4–6 weeks made to order',
    origin: 'Crafted in Portugal',
    materialsList: [
      'Solid European white oak cabinet',
      'Honed Navona travertine inset surface',
      'Dovetail drawer box with soft-close runner',
    ],
    care: 'Wipe travertine with gentle neutral soap. Avoid abrasive pads on matte oak finish.',
    finishes: [
      { name: 'Pale Oak / Ivory Travertine', swatch: '#D8CBB8', note: 'Soft serene palette' },
    ],
  },
  {
    id: 'verona-dining-table',
    refId: 'NST-DN-004',
    name: 'Verona Dining Table',
    category: 'Dining',
    material: 'Walnut',
    materials: ['Walnut'],
    colour: 'Walnut Brown',
    style: 'Architectural',
    searchKeywords: 'Verona Dining Table NST-DN-004 Dining Walnut',
    shortDescription:
      'Generous eight-seater solid walnut dining table with softly chamfered edges and tapered legs.',
    fullDescription:
      'Built to gather around for decades, the Verona Dining Table joins wide full-length planks of select American walnut into a monolithic tabletop with a feather-light chamfered underside. Angled tapered legs maximize knee room for eight to ten guests.',
    image: '/src/assets/images/prod_verona_dining_1797823736747.webp',
    imageAlt: 'Verona eight-seater solid walnut dining table with chamfered edge',
    price: 4950,
    dimensions: '240 W × 100 D × 75 H cm (Seats 8–10)',
    weight: '84 kg',
    leadTime: '8–10 weeks made to order',
    origin: 'Crafted in Denmark',
    materialsList: [
      'Continuous wide-plank solid American walnut',
      'Concealed steel tension rods for stability',
      'Low-sheen food-safe matte wax oil',
    ],
    care: 'Wipe spills promptly. Refresh surface lightly with natural care wax every 12–18 months.',
    finishes: [
      { name: 'Natural Oiled Walnut', swatch: '#765B46', note: 'Rich chocolate grain' },
      {
        name: 'Dark Espresso Walnut',
        swatch: '#41342B',
        note: 'Deep stained finish',
        image: '/src/assets/images/verona_dark_espresso_1797824988023.webp',
      },
    ],
  },
  {
    id: 'linden-dining-chair',
    refId: 'NST-DN-011',
    name: 'Linden Dining Chair',
    category: 'Dining',
    material: 'Walnut',
    materials: ['Walnut'],
    colour: 'Walnut Brown',
    style: 'Sculptural',
    searchKeywords: 'Linden Dining Chair NST-DN-011 Dining Walnut Paper Cord',
    shortDescription:
      'Steam-bent walnut backrest paired with a hand-woven natural Danish paper cord seat.',
    fullDescription:
      'Each Linden Dining Chair takes over 120 metres of natural twisted paper cord woven by hand onto a steam-bent walnut frame. Its sweeping continuous backrest supports long evenings at the table with remarkable lightness and warmth.',
    image: '/src/assets/images/prod_linden_chair_1797832706289.webp',
    imageAlt: 'Linden Dining Chair in steam-bent walnut with natural paper cord seat',
    price: 780,
    dimensions: '54 W × 51 D × 76 H cm (Seat H 45 cm)',
    weight: '5.4 kg',
    leadTime: '4–6 weeks made to order',
    origin: 'Crafted in Denmark',
    materialsList: [
      'Steam-bent solid American walnut backrest',
      'Hand-woven unbleached Danish paper cord',
      'Natural oil satin timber finish',
    ],
    care: 'Dust frame and cord with dry soft brush. Paper cord develops a warm patina over time.',
    finishes: [
      { name: 'Walnut / Natural Cord', swatch: '#765B46', note: 'Classic contrast' },
    ],
  },
  {
    id: 'mercer-travertine-sideboard',
    refId: 'NST-DN-019',
    name: 'Mercer Travertine Sideboard',
    category: 'Dining',
    material: 'Walnut',
    materials: ['Walnut', 'Travertine'],
    colour: 'Walnut Brown',
    style: 'Architectural',
    searchKeywords: 'Mercer Travertine Sideboard NST-DN-019 Dining Walnut Sideboard',
    shortDescription:
      'Wide walnut dining sideboard crowned with a solid travertine slab and brushed bronze hardware.',
    fullDescription:
      'Named after our New York showroom street, the Mercer Sideboard serves as a generous dining credenza for tableware, glassware, and hosting essentials. A thick honed travertine deck crowns four softly recessed walnut doors fitted with brushed bronze handles.',
    image: '/src/assets/images/prod_mercer_sideboard_1797832707837.webp',
    imageAlt: 'Mercer Travertine Sideboard in walnut with solid stone top and bronze pulls',
    price: 4480,
    dimensions: '192 W × 48 D × 82 H cm',
    weight: '112 kg',
    leadTime: '8–12 weeks made to order',
    origin: 'Crafted in Italy',
    materialsList: [
      'Solid & quarter-cut American walnut casework',
      '25 mm honed Italian travertine top slab',
      'Brushed unlacquered solid bronze hardware',
    ],
    care: 'Protect stone top with coasters during service. Wipe timber surfaces gently with dry microfiber.',
    finishes: [
      { name: 'Walnut / Roman Travertine', swatch: '#6B523F', note: 'Signature pairing' },
    ],
  },
  {
    id: 'solis-alabaster-lamp',
    refId: 'NST-HD-019',
    name: 'Solis Alabaster Lamp',
    category: 'Home Décor',
    material: 'Alabaster',
    materials: ['Alabaster'],
    colour: 'Warm Ivory',
    style: 'Sculptural',
    searchKeywords: 'Solis Alabaster Lamp NST-HD-019 Home Decor Lighting Alabaster',
    shortDescription:
      'Hand-turned Spanish alabaster dome casting a warm ambient glow over an aged brass base.',
    fullDescription:
      'Carved from a single block of translucent Aragonese alabaster, no two Solis domes reveal the same luminous veining. When illuminated by the integrated dimmable warm LED core, the stone glows with a soft candlelit calm across plaster walls and timber consoles.',
    image: '/src/assets/images/prod_solis_lamp_1797832708593.webp',
    imageAlt: 'Solis Alabaster Lamp with glowing hand-turned stone dome and aged brass base',
    price: 890,
    dimensions: 'Ø 28 × 36 H cm',
    weight: '6.2 kg',
    leadTime: '3–4 weeks made to order',
    origin: 'Turned in Aragon, Spain',
    materialsList: [
      'Solid translucent Spanish alabaster shade',
      'Hand-aged brushed brass stem & base',
      'Dimmable 2700K integrated LED · braided linen cord',
    ],
    care: 'Dust stone shade with a dry soft cloth only; never immerse or apply liquid cleaners.',
    finishes: [
      { name: 'Translucent Ivory / Aged Brass', swatch: '#EAE3D6', note: 'Warm 2700K glow' },
    ],
  },
  {
    id: 'arc-standing-mirror',
    refId: 'NST-HD-027',
    name: 'Arc Standing Mirror',
    category: 'Home Décor',
    material: 'Oak',
    materials: ['Oak'],
    colour: 'Sand Beige',
    style: 'Minimalist',
    searchKeywords: 'Arc Standing Mirror NST-HD-027 Home Decor Mirror Oak',
    shortDescription: 'Full-length arched floor mirror framed in slim hand-oiled European oak.',
    fullDescription:
      'Designed to amplify daylight and soften architectural corners, the Arc Standing Mirror wraps low-iron crystal glass in a slender steam-bent oak profile. Equipped with discreet rear brass wall-tether brackets so it can lean securely or mount flush.',
    image: '/src/assets/images/prod_arc_mirror_plate.webp',
    imageAlt: 'Arc Standing Mirror full-length arched mirror in slim European oak frame',
    price: 1240,
    dimensions: '78 W × 4.5 D × 188 H cm',
    weight: '29 kg',
    leadTime: '4–6 weeks made to order',
    origin: 'Crafted in Belgium',
    materialsList: [
      'Steam-bent solid European white oak frame',
      'Low-iron distortion-free silvered mirror glass',
      'Concealed antique brass wall-anchor kit',
    ],
    care: 'Spray ammonia-free glass cleaner onto a cloth rather than directly onto the mirror edge.',
    finishes: [
      { name: 'Natural Hand-Oiled Oak', swatch: '#C9B396', note: 'Warm blonde timber' },
    ],
  },
  {
    id: 'pietra-alabaster-plinth',
    refId: 'NST-LR-052',
    name: 'Pietra Alabaster Plinth',
    category: 'Living Room',
    material: 'Alabaster',
    materials: ['Alabaster', 'Travertine'],
    colour: 'Warm Ivory',
    style: 'Architectural',
    searchKeywords: 'Pietra Alabaster Plinth NST-LR-052 Living Room Alabaster Travertine Side Table Stone',
    shortDescription:
      'Monolithic side table pairing a translucent Spanish alabaster crown with a honed travertine base.',
    fullDescription:
      'Conceived as both sculptural pedestal and subtle ambient lantern, the Pietra Plinth stacks a softly illuminated block of translucent Aragonese alabaster directly atop unfilled vein-cut Roman travertine. Seamless mitred edges highlight the natural geological transition between glowing crystal and porous stone.',
    image: '/src/assets/images/prod_pietra_alabaster_plinth_1797824369014.webp',
    imageAlt: 'Pietra Alabaster Plinth side table with translucent alabaster crown and travertine base',
    price: 2650,
    dimensions: '42 W × 42 D × 46 H cm',
    weight: '48 kg',
    leadTime: '6–8 weeks made to order',
    origin: 'Crafted in Spain & Italy',
    materialsList: [
      'Translucent Spanish alabaster upper cube',
      'Solid unfilled vein-cut Roman travertine base',
      'Concealed warm 2700K dimmable core light',
    ],
    care: 'Dust stone surfaces with a dry microfiber cloth. Keep sealed travertine free of acidic liquids.',
    finishes: [
      { name: 'Ivory Alabaster / Roman Travertine', swatch: '#E5DAC8', note: 'Warm backlit vein' },
    ],
  },
  {
    id: 'oslo-oak-dining-table',
    refId: 'NST-DN-026',
    name: 'Oslo Oak Dining Table',
    category: 'Dining',
    material: 'Oak',
    materials: ['Oak'],
    colour: 'Sand Beige',
    style: 'Minimalist',
    searchKeywords: 'Oslo Oak Dining Table NST-DN-026 Dining European Oak Trestle Table',
    shortDescription:
      'Wide-plank soap-finished European white oak dining table set on architectural twin slab legs.',
    fullDescription:
      'Celebrated for its quiet pale patina, the Oslo Dining Table joins three generous solid European oak planks with fine shadow-gap seams over recessed trestle slabs. Finished in traditional Nordic white soap oil, the surface feels raw and silky beneath the hand while maturing gracefully with daily gatherings.',
    image: '/src/assets/images/prod_oslo_oak_table_1797824370398.webp',
    imageAlt: 'Oslo Oak Dining Table crafted from pale European white oak with twin trestle slab legs',
    price: 4450,
    dimensions: '230 W × 98 D × 75 H cm (Seats 8)',
    weight: '78 kg',
    leadTime: '8–10 weeks made to order',
    origin: 'Crafted in Denmark',
    materialsList: [
      'Solid quarter-sawn European white oak planks',
      'Traditional Nordic white soap oil finish',
      'Architectural mortised twin slab trestle base',
    ],
    care: 'Wipe with damp cloth following wood grain. Reapply gentle natural wood soap annually.',
    finishes: [
      { name: 'Soap-Finished White Oak', swatch: '#D6C6AE', note: 'Pale raw matte' },
    ],
  },
  {
    id: 'caldera-alabaster-sconce',
    refId: 'NST-HD-034',
    name: 'Caldera Alabaster Sconce',
    category: 'Home Décor',
    material: 'Alabaster',
    materials: ['Alabaster'],
    colour: 'Warm Ivory',
    style: 'Sculptural',
    searchKeywords: 'Caldera Alabaster Sconce NST-HD-034 Home Decor Lighting Wall Sconce Alabaster Bronze',
    shortDescription:
      'Cylindrical architectural wall sconce carved from Spanish alabaster and held in brushed bronze brackets.',
    fullDescription:
      'Turned from a solid cylinder of naturally veined alabaster, the Caldera Sconce washes limewash and plaster walls in soft diffused 2700K light. Minimal unlacquered bronze mounting brackets frame the stone cleanly for hallways, bedrooms, and flanking mirrors.',
    image: '/src/assets/images/prod_caldera_alabaster_sconce_1797824370946.webp',
    imageAlt: 'Caldera Alabaster wall sconce emitting warm diffused light against ivory plaster',
    price: 680,
    dimensions: '11 W × 12 D × 42 H cm',
    weight: '3.6 kg',
    leadTime: '3–4 weeks made to order',
    origin: 'Turned in Aragon, Spain',
    materialsList: [
      'Hand-carved solid translucent Spanish alabaster',
      'Machined unlacquered brushed bronze brackets',
      'Hardwired dimmable 2700K warm LED array',
    ],
    care: 'Dust gently with a dry soft brush or microfiber cloth. Avoid liquid cleaners on raw stone.',
    finishes: [
      { name: 'Ivory Alabaster / Brushed Bronze', swatch: '#E2D8C8', note: 'Warm matte metal' },
    ],
  },
];

export const ROOM_METADATA: Record<
  Category,
  { subtitle: string; description: string; heroImage: string; heroAlt: string }
> = {
  'Living Room': {
    subtitle: 'Gathering & Quiet Rest',
    description:
      'Low-slung seating, monolithic stone tables, and fluted casework composed to bring architectural calm to everyday living.',
    heroImage: '/src/assets/images/room_living_hero_1797823899207.webp',
    heroAlt: 'NESTORA living room featuring curved bouclé seating, travertine hearth, and fluted walnut console',
  },
  Bedroom: {
    subtitle: 'Sanctuary & Proportion',
    description:
      'Grounded timber platforms, linen-panelled storage, and natural stone bedside pieces tailored for restorative sleep environments.',
    heroImage: '/src/assets/images/room_bedroom_hero_1797823900856.webp',
    heroAlt: 'NESTORA serene primary bedroom with oak linen wardrobe and sunlit terrace view',
  },
  Dining: {
    subtitle: 'Ritual & Craftsmanship',
    description:
      'Wide-plank walnut dining tables, hand-woven paper cord chairs, and travertine-crowned sideboards built to gather around for generations.',
    heroImage: '/src/assets/images/room_dining_hero_1797823902641.webp',
    heroAlt: 'NESTORA sunlit dining gallery with travertine-topped walnut credenza overlooking olive courtyard',
  },
  'Home Décor': {
    subtitle: 'Light & Tactile Objects',
    description:
      'Translucent Spanish alabaster illumination and full-length framed mirrors that refine atmosphere and amplify natural daylight.',
    heroImage: '/src/assets/images/room_decor_hero_1797823902938.webp',
    heroAlt: 'NESTORA home décor still life featuring translucent alabaster lamp and slim oak arched mirror',
  },
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
