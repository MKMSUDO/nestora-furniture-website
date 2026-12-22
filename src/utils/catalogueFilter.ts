import {
  COLOUR_OPTIONS,
  MATERIAL_OPTIONS,
  STYLE_OPTIONS,
  type Category,
  type ColourFilter,
  type MaterialFilter,
  type Product,
  type StyleFilter,
} from '../data/catalogue';

export interface CatalogueFilterState {
  category: Category | 'all';
  searchQuery: string;
  material: string;
  colour: string;
  style: string;
}

export interface CountedOption<T extends string> {
  value: T;
  label: string;
  count: number;
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function matchesSearchQuery(product: Product, rawQuery: string): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const haystack = normalizeSearchText(
    [
      product.name,
      product.refId,
      product.category,
      product.material,
      product.materials.join(' '),
      product.colour,
      product.style,
      product.origin,
      product.shortDescription,
      product.fullDescription,
      product.materialsList.join(' '),
      product.finishes.map((f) => `${f.name} ${f.note}`).join(' '),
      product.searchKeywords,
    ].join(' ')
  );

  return tokens.every((token) => haystack.includes(token));
}

export function filterCatalogueProducts(
  products: Product[],
  state: CatalogueFilterState
): Product[] {
  return products.filter((product) => {
    const matchCategory = state.category === 'all' || product.category === state.category;
    const matchMaterial =
      state.material === 'all' ||
      product.materials.includes(state.material as MaterialFilter);
    const matchColour = state.colour === 'all' || product.colour === state.colour;
    const matchStyle = state.style === 'all' || product.style === state.style;
    const matchSearch = matchesSearchQuery(product, state.searchQuery);

    return matchCategory && matchMaterial && matchColour && matchStyle && matchSearch;
  });
}

export function getCategoryCounts(
  products: Product[],
  state: Omit<CatalogueFilterState, 'category'>
): Record<Category | 'all', number> {
  const matching = filterCatalogueProducts(products, {
    ...state,
    category: 'all',
  });

  const counts: Record<Category | 'all', number> = {
    all: matching.length,
    'Living Room': 0,
    Bedroom: 0,
    Dining: 0,
    'Home Décor': 0,
  };

  for (const product of matching) {
    counts[product.category] += 1;
  }

  return counts;
}

export function getAttributeFilterOptions(
  products: Product[],
  state: CatalogueFilterState
): {
  materials: CountedOption<MaterialFilter>[];
  colours: CountedOption<ColourFilter>[];
  styles: CountedOption<StyleFilter>[];
} {
  const materials = MATERIAL_OPTIONS.filter((opt) =>
    products.some((p) => p.materials.includes(opt.value))
  ).map((opt) => ({
    value: opt.value,
    label: opt.label,
    count: filterCatalogueProducts(products, { ...state, material: opt.value }).length,
  }));

  const colours = COLOUR_OPTIONS.filter((opt) =>
    products.some((p) => p.colour === opt.value)
  ).map((opt) => ({
    value: opt.value,
    label: opt.label,
    count: filterCatalogueProducts(products, { ...state, colour: opt.value }).length,
  }));

  const styles = STYLE_OPTIONS.filter((opt) =>
    products.some((p) => p.style === opt.value)
  ).map((opt) => ({
    value: opt.value,
    label: opt.label,
    count: filterCatalogueProducts(products, { ...state, style: opt.value }).length,
  }));

  return { materials, colours, styles };
}
