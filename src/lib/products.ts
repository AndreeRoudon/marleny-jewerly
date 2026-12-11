export const categories = ["juegos", "collares", "pulseras"] as const;
export type Category = (typeof categories)[number];

export const productSlugs = [
  "juego-arbol-de-la-vida",
  "juego-flor-delicada",
  "juego-corazon",
  "juego-corazon-rubi",
  "juego-luna-calada",
  "juego-osito-onix",
  "juego-flor-de-loto",
  "juego-flor-filigrana",
  "juego-mariposa-filigrana",
  "juego-estrella-filigrana",
  "juego-flor-de-cerezo",
  "juego-colibri",
  "collar-flor-turquesa",
  "collar-cruz-clasica",
  "collar-ancla",
  "collar-medalla",
  "collar-timon-marinero",
  "pulsera-corazones-entrelazados",
  "pulsera-cuadrifolio",
  "pulsera-trebol-filigrana",
  "pulsera-dijes-celestiales",
  "pulsera-piedras-de-colores",
  "pulsera-perlas-y-esferas",
  "pulsera-cristales-facetados",
  "pulsera-nudo-celta",
  "pulsera-perlas-naturales",
  "pulsera-cuentas-rojas",
  "pulsera-rombos-y-esferas",
  "pulsera-diamantada",
  "pulsera-corazones-torzal",
  "pulsera-espiga-de-bolitas",
  "pulsera-dijes-de-la-suerte",
  "pulsera-espiral",
  "pulsera-bolitas-clasicas",
  "pulsera-san-benito",
  "pulsera-arbol-de-la-vida",
  "pulsera-flor-de-colores",
  "pulsera-doble-bolita",
  "pulsera-espiral-fina",
] as const;
export type ProductSlug = (typeof productSlugs)[number];

export type Product = {
  slug: ProductSlug;
  category: Category;
  /** Precio en soles (S/). PROVISIONAL: reemplazar por los precios reales. */
  price: number;
  featured?: boolean;
};

// Los nombres viven en messages/es.json (products.items.<slug>).
export const products: readonly Product[] = [
  { slug: "juego-arbol-de-la-vida", category: "juegos", price: 129, featured: true },
  { slug: "pulsera-dijes-de-la-suerte", category: "pulseras", price: 119, featured: true },
  { slug: "juego-corazon-rubi", category: "juegos", price: 119, featured: true },
  { slug: "pulsera-flor-de-colores", category: "pulseras", price: 99, featured: true },
  { slug: "collar-flor-turquesa", category: "collares", price: 139, featured: true },
  { slug: "pulsera-perlas-naturales", category: "pulseras", price: 109, featured: true },
  { slug: "juego-mariposa-filigrana", category: "juegos", price: 135 },
  { slug: "pulsera-san-benito", category: "pulseras", price: 89 },
  { slug: "juego-colibri", category: "juegos", price: 139 },
  { slug: "pulsera-corazones-entrelazados", category: "pulseras", price: 95 },
  { slug: "juego-luna-calada", category: "juegos", price: 109 },
  { slug: "pulsera-arbol-de-la-vida", category: "pulseras", price: 105 },
  { slug: "juego-flor-filigrana", category: "juegos", price: 135 },
  { slug: "pulsera-cuadrifolio", category: "pulseras", price: 109 },
  { slug: "juego-estrella-filigrana", category: "juegos", price: 129 },
  { slug: "pulsera-trebol-filigrana", category: "pulseras", price: 95 },
  { slug: "juego-flor-de-loto", category: "juegos", price: 99 },
  { slug: "pulsera-dijes-celestiales", category: "pulseras", price: 115 },
  { slug: "juego-corazon", category: "juegos", price: 95 },
  { slug: "pulsera-piedras-de-colores", category: "pulseras", price: 99 },
  { slug: "juego-flor-delicada", category: "juegos", price: 89 },
  { slug: "pulsera-perlas-y-esferas", category: "pulseras", price: 99 },
  { slug: "juego-flor-de-cerezo", category: "juegos", price: 115 },
  { slug: "pulsera-cristales-facetados", category: "pulseras", price: 89 },
  { slug: "juego-osito-onix", category: "juegos", price: 105 },
  { slug: "pulsera-nudo-celta", category: "pulseras", price: 99 },
  { slug: "collar-cruz-clasica", category: "collares", price: 149 },
  { slug: "pulsera-cuentas-rojas", category: "pulseras", price: 69 },
  { slug: "collar-ancla", category: "collares", price: 145 },
  { slug: "pulsera-rombos-y-esferas", category: "pulseras", price: 95 },
  { slug: "collar-medalla", category: "collares", price: 85 },
  { slug: "pulsera-diamantada", category: "pulseras", price: 79 },
  { slug: "collar-timon-marinero", category: "collares", price: 79 },
  { slug: "pulsera-corazones-torzal", category: "pulseras", price: 99 },
  { slug: "pulsera-espiga-de-bolitas", category: "pulseras", price: 109 },
  { slug: "pulsera-espiral", category: "pulseras", price: 89 },
  { slug: "pulsera-bolitas-clasicas", category: "pulseras", price: 85 },
  { slug: "pulsera-doble-bolita", category: "pulseras", price: 115 },
  { slug: "pulsera-espiral-fina", category: "pulseras", price: 79 },
];

export const featuredProducts = products.filter((p) => p.featured);

export function productImage(slug: ProductSlug): string {
  return `/images/products/${slug}.webp`;
}

export function isCategory(value: string | null): value is Category {
  return value !== null && (categories as readonly string[]).includes(value);
}

/** Tramos de presupuesto para el recorrido de regalos (precios en S/, ajustables). */
export const budgets = [
  { id: "hasta-100", max: 100 }, // precio < 100
  { id: "100-130", min: 100, max: 130 }, // 100 ≤ precio ≤ 130
  { id: "mas-130", min: 130 }, // precio > 130
] as const;
export type BudgetId = (typeof budgets)[number]["id"];

export function inBudget(price: number, id: BudgetId): boolean {
  if (id === "hasta-100") return price < 100;
  if (id === "100-130") return price >= 100 && price <= 130;
  return price > 130;
}

export function isBudget(value: string | null): value is BudgetId {
  return value !== null && budgets.some((b) => b.id === value);
}

/** Productos con foto con modelo (generada con Higgsfield): se muestran en su ficha. */
export const lifestyleSlugs: readonly ProductSlug[] = [
  "juego-corazon-rubi",
  "collar-flor-turquesa",
  "pulsera-dijes-de-la-suerte",
  "juego-mariposa-filigrana",
  "pulsera-perlas-naturales",
];

/** Fotos grandes de la tienda (fijas, no clicables): una por categoría, en este orden. */
export const shopFeatureSlugs: readonly ProductSlug[] = [
  "juego-corazon-rubi",
  "collar-flor-turquesa",
  "pulsera-dijes-de-la-suerte",
];

export function lifestyleImage(slug: ProductSlug): string | null {
  return lifestyleSlugs.includes(slug) ? `/images/lifestyle/${slug}-modelo.webp` : null;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
