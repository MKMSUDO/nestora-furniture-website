export type JournalCategory = 'Materials' | 'Architecture' | 'Craft';

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  pullQuote?: {
    quote: string;
    attribution?: string;
  };
  table?: ArticleTable;
  listTitle?: string;
  listItems?: string[];
}

export interface JournalArticle {
  id: string;
  issue: string;
  category: JournalCategory;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  figureCaption: string;
  excerpt: string;
  keyNotes: { label: string; value: string }[];
  sections: ArticleSection[];
  relatedProductIds: string[];
}

export const JOURNAL_HERO_IMAGE =
  '/src/assets/images/blog_journal_hero_1797928160631.webp';

export const JOURNAL_HERO_ALT =
  'NESTORA studio material library desk with travertine stone samples, oiled walnut blocks, Belgian linen swatches, brass caliper, and open monograph notebook';

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Materials',
  'Architecture',
  'Craft',
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'living-with-honed-travertine',
    issue: 'Essay 01',
    category: 'Materials',
    title: 'Living with Honed Travertine: Quarry Origins, Porosity, and Quiet Patina',
    subtitle:
      'A practical monograph on how Roman travertine forms, why vein-cut and cross-cut slabs behave differently under daily light, and how to live comfortably with unsealed pores.',
    author: 'Elena Rostova',
    authorRole: 'Material Director, NESTORA',
    publishedAt: 'December 14, 2026',
    publishedIso: '2026-12-14',
    readTime: '8 min read',
    coverImage: '/src/assets/images/blog_travertine_quarry_1797928163839.webp',
    coverAlt:
      'Honed Italian Roman travertine stone slabs leaning beside a sunlit plaster atelier wall',
    figureCaption:
      'Fig. 1 — Unfilled, honed Roman Classico travertine slabs selected for low-angle raking light prior to fabrication.',
    excerpt:
      'Travertine asks for a different relationship than engineered quartz. Its open pores catch morning shadow, record subtle seasonal shifts, and lend calm geological weight to contemporary rooms.',
    keyNotes: [
      { label: 'Primary Quarry', value: 'Tivoli, Lazio, Italy' },
      { label: 'Surface Finish', value: 'Matte Honed (Unfilled)' },
      { label: 'Mohs Hardness', value: '3.0 – 4.0 Calcite' },
      { label: 'Reseal Cycle', value: 'Every 12 – 18 Months' },
    ],
    relatedProductIds: [
      'monolith-travertine-table',
      'mercer-travertine-sideboard',
      'pietra-alabaster-plinth',
    ],
    sections: [
      {
        id: 'quarry-anatomy',
        heading: 'How Mineral Springs Write the Grain',
        paragraphs: [
          'True travertine is neither marble nor granite; it is a terrestrial limestone precipitated by calcium-rich mineral springs around ancient geothermal vents. Over tens of thousands of years, escaping carbon dioxide bubbles and settled organic matter created the fine horizontal voids that give Tivoli stone its unmistakable porous rhythm. When architects specify travertine for a coffee table or architectural plinth, they are specifying a cross-section of slow hydraulic geology.',
          'How a block is sawn out of the quarry floor completely transforms its visual register. Vein-cut slabs slice perpendicular to the sedimentary bedding planes, exposing linear striated bands that feel calm, architectural, and directional—ideal for monolith tables and horizontal credenza tops. Cross-cut slabs slice parallel to the bedding planes, producing cloudy, swirling fields with softer tonal drift that dissipate harsh glare in strongly daylit rooms.',
        ],
      },
      {
        id: 'honed-vs-filled',
        heading: 'Honed Open-Pore vs. Resin-Filled Surfaces',
        paragraphs: [
          'Much of the commercial travertine seen in hotels has been heavily troweled with tinted polyester resin and buffed to a mirror sheen. That approach seals the stone against spills, yet it also flattens the exact tactile quality that makes travertine compelling: the subtle interplay between chalky mineral ridges and soft shadowed cavities. In our studio editions, slabs are calibrated, honed flat to a 400-grit velvet matte, and left deliberately unfilled.',
          'Unfilled stone does not behave identically to glass or lacquered timber, so placing pieces thoughtfully matters. On a low lounge table, the matte surface diffuses lamp reflections and feels cool and grounding under the palm. For dining or bar zones where citrus, wine, and oil appear daily, selecting a clear matte penetrating sealer preserves the raw appearance while giving you generous wiping time before liquids migrate into the calcite structure.',
        ],
        pullQuote: {
          quote:
            'A stone surface should never imitate plastic. The small mineral irregularities that catch late-afternoon light are what stop a minimalist room from feeling sterile.',
          attribution: 'Elena Rostova, Material Director',
        },
        table: {
          caption: 'Comparison of NESTORA travertine cuts and finish treatments',
          headers: ['Specification', 'Roman Classico (Vein-Cut)', 'Silver Travertine (Vein-Cut)', 'Cross-Cut Filled'],
          rows: [
            ['Undertone', 'Warm sand & bone ivory', 'Cool ash, pewter & warm taupe', 'Soft cream & pale ochre'],
            ['Pore Character', 'Linear, open natural cavities', 'Tight horizontal striations', 'Resin-levelled matte plane'],
            ['Best Placement', 'Living plinths & sideboards', 'High-contrast dining accents', 'Heavy culinary prep areas'],
            ['Touch & Glare', 'Chalky, zero specular reflection', 'Smooth, directional light sheen', 'Uniform silky velvet finish'],
          ],
        },
      },
      {
        id: 'living-patina',
        heading: 'What Patina Actually Looks Like Over Ten Years',
        paragraphs: [
          'Before committing to natural limestone, clients often ask whether the stone will stay identical to showroom photography. The honest answer is no—and that is precisely why historic Roman lobbies and mid-century pavilions age so convincingly. Acidic liquids such as lemon juice, vinegar, and sparkling water lightly etch calcite, leaving a dull pale mark where surface sheen changes. Over time, repeated wiping and gentle buffing blend those micro-etchings into a soft overall patina.',
          'The secret to living effortlessly with travertine is treating it like saddle leather or solid oak rather than a fragile museum specimen. Coasters for chilled citrus glasses, woven felt runners beneath glazed ceramic bowls, and soft dry dusting keep the surface calm for decades without forcing you to tiptoe around your own living room.',
        ],
      },
      {
        id: 'care-protocol',
        heading: 'A Simple Seasonal Care Protocol',
        paragraphs: [
          'Maintenance requires far less intervention than most specifiers assume. Harsh multi-surface sprays, ammonia, and abrasive sponges do far more harm than ordinary household dust. Stick to pH-neutral stone soap diluted in warm water and dry promptly with an unbleached cotton cloth so minerals do not settle back into the pores.',
        ],
        listTitle: 'Recommended Studio Maintenance Routine',
        listItems: [
          'Weekly dusting: Use a dry microfiber cloth or soft horsehair brush attachment to lift fine grit out of open horizontal veins.',
          'Immediate spill response: Blot—never wipe vigorously—coffee, tea, or red wine with unbleached paper towel to avoid spreading pigment outward.',
          'Monthly wash: Wipe gently with a damp cloth wrung in warm water and two drops of pH-neutral limestone cleanser, then towel dry.',
          'Annual resealing: Test with three drops of water. If the stone darkens in under three minutes, apply one thin coat of matte breathable fluoropolymer sealer.',
        ],
      },
    ],
  },
  {
    id: 'proportion-of-calm-living-rooms',
    issue: 'Essay 02',
    category: 'Architecture',
    title: 'The Proportion of Calm: Designing Living Rooms Around Negative Space',
    subtitle:
      'Why crowding a room with matching sets creates visual noise, and how low seating horizons, circulation clearances, and restrained tonal contrast bring quiet balance.',
    author: 'Marcus Lindqvist',
    authorRole: 'Principal Interior Architect',
    publishedAt: 'November 28, 2026',
    publishedIso: '2026-11-28',
    readTime: '7 min read',
    coverImage: '/src/assets/images/blog_living_proportion_1797928165728.webp',
    coverAlt:
      'Serene contemporary living room framed by morning sunlight, travertine floor planes, and generous negative space around low bouclé seating',
    figureCaption:
      'Fig. 2 — Low-slung seating silhouettes leave the upper two-thirds of the wall open, allowing daylight to register as an architectural surface.',
    excerpt:
      'Calm rooms rarely rely on fewer possessions alone. They depend on measured intervals between objects, deliberate sightlines toward daylight, and seating heights that let the walls breathe.',
    keyNotes: [
      { label: 'Target Open Floor', value: '35% – 45% Unoccupied' },
      { label: 'Low Horizon Line', value: '70 – 78 cm Back Height' },
      { label: 'Sofa to Table Gap', value: '40 – 45 cm Optimal' },
      { label: 'Primary Walkway', value: '90 cm Minimum Clear' },
    ],
    relatedProductIds: [
      'sorensen-linen-sofa',
      'kanso-lounge-chair',
      'arc-standing-mirror',
    ],
    sections: [
      {
        id: 'forty-percent-rule',
        heading: 'Designing the Interval Between Pieces',
        paragraphs: [
          'When furnishing a newly renovated apartment, the instinctive impulse is to fill every quiet corner—a console beneath every window, twin accent chairs facing an oversized sofa, decorative vessels occupying every horizontal plane. Yet perceived spaciousness has very little to do with square footage. It is governed by how clearly the eye can read the floor plane as it moves from the doorway toward the natural light source.',
          'In residential architecture, reserving roughly forty percent of the visible floor as uninterrupted negative space gives each furniture piece sculptural clarity. A low linen sofa floating thirty centimeters off a lime-washed wall casts a calm shadow channel behind it; a solitary travertine plinth framed in morning light holds far more presence than a wall crowded with matching storage cabinets.',
        ],
      },
      {
        id: 'seating-horizons',
        heading: 'Lowering the Horizon Line',
        paragraphs: [
          'Most contemporary sofas and dining chairs sit taller than traditional architectural proportions warrant. High backrests slice horizontally through window sills, interrupt plaster wall textures, and divide compact rooms into separate visual pockets. Keeping lounge seating horizons between 70 and 78 centimeters allows sightlines to glide uninterrupted from entrance hall to garden glazing.',
          'Pairing low horizontal upholstery with one deliberate vertical anchor—such as an arched solid oak standing mirror or a slender blackened-bronze reading lamp—creates subtle vertical tension without feeling heavy. The eye rests comfortably along the lower third of the room while the ceiling volume feels taller and airier than its measured height.',
        ],
        pullQuote: {
          quote:
            'Negative space is never leftover room. It is the frame that allows timber grain, raw flax, and natural shadow to perform quietly.',
          attribution: 'Marcus Lindqvist, Principal Interior Architect',
        },
        table: {
          caption: 'NESTORA living room clearance & spatial proportion guide',
          headers: ['Zone / Relationship', 'Compact Room', 'Generous Room', 'Design Rationale'],
          rows: [
            ['Sofa front to coffee table', '38 cm', '45 cm', 'Easy glass reach without knee crowding'],
            ['Primary circulation path', '85 cm', '105 cm', 'Unimpeded shoulder clearance past seating'],
            ['Area rug front border', '20 cm under sofa', 'Full group anchored', 'Visually unites pieces into one island'],
            ['Coffee table length ratio', '55% of sofa width', '65% of sofa width', 'Preserves balance across the elevation'],
          ],
        },
      },
      {
        id: 'tonal-contrast',
        heading: 'Balancing Quiet Neutrals with Obsidian Anchors',
        paragraphs: [
          'Rooms dressed solely in ivory, pale cream, and blonde wood frequently flatten under overcast winter skies. Without darker anchoring tones, even exquisite upholstery loses depth and dissolves into glare. The most restful neutral interiors rely on three distinct value steps: a luminous architectural envelope (plaster, travertine, flax linen), a tactile mid-tone bridge (oatmeal bouclé, smoked oak, brushed bronze), and a grounded dark anchor (oiled black walnut, charcoal wool, or dark patinated metal).',
          'Even in small proportions—a walnut lounge chair frame beside a pale linen sofa, or a dark bronze stem rising beside pale lime wash—those darker strokes sharpen every adjacent texture. Soft ivory textiles actually read warmer and cleaner when held in gentle tension against obsidian-brown timber.',
        ],
      },
      {
        id: 'daylight-layering',
        heading: 'Orchestrating Morning Glare and Evening Warmth',
        paragraphs: [
          'Natural daylight moves across a room far more dramatically than overhead fixtures ever will. Before placing a rug or lounge chair, observe where harsh afternoon sun lands at 3 PM and where softer diffused bounce light lingers near pale plaster walls. Reserve textured fabrics like raw bouclé and open-pore limestone for raking light zones where shadows reveal weave depth, and position mirrors obliquely to draw northern light deeper into shadowed corners.',
        ],
        listTitle: 'Checklist Before Finalizing a Room Layout',
        listItems: [
          'Check arrival sightline: Stand inside the threshold and ensure the primary window remains visible past seating backs.',
          'Edit one piece out: Remove the smallest side table or accent stool before deciding a corner feels unfinished.',
          'Layer three lamp heights: Combine one floor lamp, one low sculptural table lamp, and warm 2700K indirect wall wash after dusk.',
          'Align rug geometry: Run the longest edge of the rug parallel to the primary daylight wall to steady the room.',
        ],
      },
    ],
  },
  {
    id: 'european-timber-craft-joinery',
    issue: 'Essay 03',
    category: 'Craft',
    title: 'European Timber Craft: Solid Walnut, Smoked Oak, and Enduring Joinery',
    subtitle:
      'Inside the kiln-drying tolerances, hand-fitted dovetail corners, and plant-oil finishes that separate heirloom architectural furniture from short-lived flat-pack veneers.',
    author: 'Sofia Moretti',
    authorRole: 'Head of Joinery & Finishing',
    publishedAt: 'November 9, 2026',
    publishedIso: '2026-11-09',
    readTime: '9 min read',
    coverImage: '/src/assets/images/blog_walnut_joinery_1797928162633.webp',
    coverAlt:
      'Solid American black walnut corner with hand-cut through-dovetail joinery resting beside curled wood shavings and a brass hand plane on an oak workbench',
    figureCaption:
      'Fig. 3 — Hand-cut through-dovetail corner joinery in kiln-dried solid black walnut, dressed with a brass smoothing plane prior to plant-oil rubbing.',
    excerpt:
      'True longevity in wood furniture starts long before a blade meets timber. Moisture equilibrium, grain orientation, and mechanical joinery dictate whether a dining table stands flat twenty years from now.',
    keyNotes: [
      { label: 'Target Moisture', value: '7% – 9% Kiln-Dried' },
      { label: 'Joinery Standard', value: 'Dovetail & Mortise' },
      { label: 'Topcoat System', value: 'Matte Hardwax Oil' },
      { label: 'Board Thickness', value: '28 – 42 mm Solid' },
    ],
    relatedProductIds: [
      'verona-dining-table',
      'oslo-oak-dining-table',
      'fluted-walnut-credenza',
    ],
    sections: [
      {
        id: 'kiln-equilibrium',
        heading: 'Respecting Seasonal Wood Movement',
        paragraphs: [
          'Solid timber never stops responding to the air around it. Between humid coastal summers and dry radiator-heated winters, a wide dining tabletop can easily expand or contract by three to five millimeters across its grain. Furniture built without accounting for that subtle breathing—glued rigidly to metal frames or trapped behind inflexible lacquer shells—inevitably checks, cups, or splits at the seams.',
          'Our partner workshops in Northern Italy and Denmark air-season rough-sawn planks outdoors before bringing them to a calibrated kiln target of seven to nine percent moisture content. Just as importantly, underside battens sit in slotted brass figure-eight fasteners so the solid plank top remains rock steady while retaining micro-freedom to shift with your home’s humidity cycle.',
        ],
      },
      {
        id: 'walnut-vs-oak',
        heading: 'Choosing Between Black Walnut and European Oak',
        paragraphs: [
          'Although walnut and oak frequently share similar architectural silhouettes, they carry distinct tactile temperatures and aging curves. American black walnut delivers deep espresso-to-chocolate heartwood with fluid ribbon figure that slowly lightens toward a warm ambered honey brown over its first five years in sunlit rooms. European white oak starts paler and crisper, with tight cathedral rays and slightly higher surface indentation resistance—ideal for heavily used family dining tables and open soap-finished pieces.',
        ],
        pullQuote: {
          quote:
            'Lacquer seals wood behind glass so you can look at it. Oil invites your hand to feel the warmth of the pores—and lets you erase twenty years of wear in an afternoon.',
          attribution: 'Sofia Moretti, Head of Joinery & Finishing',
        },
        table: {
          caption: 'Technical comparison of solid timbers used across NESTORA collections',
          headers: ['Property', 'American Black Walnut', 'European White Oak', 'Smoked Oak'],
          rows: [
            ['Janka Hardness', '1,010 lbf (resilient)', '1,360 lbf (high durability)', '1,360 lbf (high durability)'],
            ['Color Evolution', 'Deepens softer & warmer amber', 'Shifts subtly warmer honey', 'Holds deep charcoal-umber tone'],
            ['Primary Grain', 'Straight to flowing chocolate figure', 'Tight linear & medullary rays', 'Muted grain with tonal drama'],
            ['Ideal Finish', 'Clear matte plant hardwax oil', 'Traditional white soap or oil', 'Tinted matte oil sealant'],
          ],
        },
      },
      {
        id: 'mechanical-joinery',
        heading: 'Why Mechanical Joinery Outlasts Concealed Hardware',
        paragraphs: [
          'Mass-market casegoods rely heavily on cam locks, dowels stamped into particle board, and thin 0.6 millimeter edge tape. Those connections function well during initial assembly yet loosen permanently each time a piece is shifted across a floor. By contrast, hand-cut through-dovetails, wedged tenons, and bridal joints interlock end-grain with long-grain geometry—resisting pulling tension mechanically rather than depending solely on adhesive shear strength.',
          'Look closely at the underside of a credenza drawer or the apron junction beneath a dining table. Clean crisp shoulders, tight pin-to-tail tolerances, and generous solid rail thickness tell you immediately that the piece was built to be repaired, refinished, and moved between residences for decades rather than replaced every five years.',
        ],
      },
      {
        id: 'oil-finishing',
        heading: 'Repairability: Matte Hardwax Oil vs. Polyurethane',
        paragraphs: [
          'A thick glossy polyurethane shell looks impervious on day one, yet a single dropped ceramic dish creates a cloudy white fracture that can only be fixed by chemically stripping the entire top. Plant-based hardwax oils penetrate into the upper wood fibers instead of sitting as a brittle film above them. Should a water ring or deep scratch appear years later, light hand sanding with 240-grit paper along the grain followed by a rag-rubbed drop of matching oil restores the surface invisibly.',
        ],
        listTitle: 'Caring for Oiled & Soap-Finished Timber',
        listItems: [
          'Keep indoor humidity balanced between 40% and 55% during dry winter heating seasons to prevent tight joint stress.',
          'Avoid silicone furniture polishes; they build hazy residue and block future natural oil penetration.',
          'Refresh high-traffic dining tabletops with one thin maintenance coat of matte plant oil every 12 to 18 months.',
          'Rotate decorative ceramic bowls and books occasionally during the first year so sunlight evens natural timber aging.',
        ],
      },
    ],
  },
];
