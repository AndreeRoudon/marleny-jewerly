"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";
import {
  type BudgetId,
  type Category,
  type Product,
  inBudget,
  isBudget,
  categories,
  isCategory,
  lifestyleImage,
  products,
  shopFeatureSlugs,
} from "@/lib/products";
import { FilterDrawer, type Sort } from "./FilterDrawer";
import { ShopFeature, ShopTile } from "./ShopTile";

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Ritmo de la grilla (4 columnas): una foto grande 2×2 con 4 piezas al lado,
 * luego 2 filas completas (8 piezas) y la siguiente foto grande del otro lado.
 */
const LARGE_EVERY = 12;
const LARGE_FIRST = 0;

type GridItem = { kind: "product"; product: Product } | { kind: "large"; product: Product; side: "left" | "right" };

function toggle<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function ShopCatalog({
  initialCategories = [],
  initialBudgets = [],
}: {
  initialCategories?: Category[];
  initialBudgets?: BudgetId[];
}) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [cats, setCats] = useState<ReadonlySet<Category>>(() => new Set(initialCategories));
  const [buds, setBuds] = useState<ReadonlySet<BudgetId>>(() => new Set(initialBudgets));

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    const list = products
      .map((product) => ({ product, name: t(`products.items.${product.slug}`) }))
      .filter(({ product }) => cats.size === 0 || cats.has(product.category))
      .filter(({ product }) => buds.size === 0 || [...buds].some((b) => inBudget(product.price, b)))
      .filter(({ name }) => q === "" || normalize(name).includes(q));
    // Orden por defecto: juegos, luego collares, luego pulseras (orden del catálogo dentro de cada uno).
    if (sort === "featured") list.sort((a, b) => categories.indexOf(a.product.category) - categories.indexOf(b.product.category));
    if (sort === "priceAsc") list.sort((a, b) => a.product.price - b.product.price);
    if (sort === "priceDesc") list.sort((a, b) => b.product.price - a.product.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "es"));
    return list.map(({ product }) => product);
  }, [cats, buds, sort, query, t]);

  // Inserta las fotos grandes de las piezas visibles que tienen foto puesta.
  const items = useMemo<GridItem[]>(() => {
    const visibleSlugs = new Set(visible.map((p) => p.slug));
    const larges = shopFeatureSlugs
      .filter((slug) => visibleSlugs.has(slug))
      .map((slug) => visible.find((p) => p.slug === slug) as Product);
    const out: GridItem[] = [];
    let nextLarge = 0;
    visible.forEach((product, i) => {
      if (i >= LARGE_FIRST && (i - LARGE_FIRST) % LARGE_EVERY === 0 && nextLarge < larges.length) {
        out.push({ kind: "large", product: larges[nextLarge], side: nextLarge % 2 === 0 ? "right" : "left" });
        nextLarge += 1;
      }
      out.push({ kind: "product", product });
    });
    return out;
  }, [visible]);

  const clear = useCallback(() => {
    setQuery("");
    setSort("featured");
    setCats(new Set());
    setBuds(new Set());
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const active: { key: string; label: string; remove: () => void }[] = [
    ...[...cats].map((c) => ({ key: `c-${c}`, label: t(`categories.${c}`), remove: () => setCats((s) => toggle(s, c)) })),
    ...[...buds].map((b) => ({ key: `b-${b}`, label: t(`budgets.${b}`), remove: () => setBuds((s) => toggle(s, b)) })),
    ...(query.trim() ? [{ key: "q", label: `“${query.trim()}”`, remove: () => setQuery("") }] : []),
  ];

  return (
    <div>
      <div className="flex items-center justify-between gap-6 border-y border-line py-5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="group flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:text-gold"
        >
          {t("shop.filterButton")}
          <svg viewBox="0 0 20 14" className="w-5 text-cream" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M0 3h20M0 11h20" />
            <circle cx="6" cy="3" r="2.2" fill="var(--color-ink)" className="transition-transform duration-500 ease-out group-hover:translate-x-2" />
            <circle cx="14" cy="11" r="2.2" fill="var(--color-ink)" className="transition-transform duration-500 ease-out group-hover:-translate-x-2" />
          </svg>
        </button>
        <p className="text-xs uppercase tracking-[0.22em] text-muted" aria-live="polite">
          {t("shop.count", { count: visible.length })}
        </p>
      </div>

      {active.length > 0 && (
        <ul aria-label={t("shop.activeFilters")} className="mt-5 flex flex-wrap gap-2">
          {active.map((f) => (
            <li key={f.key}>
              <button
                type="button"
                onClick={f.remove}
                aria-label={t("shop.removeFilter", { label: f.label })}
                className="flex items-center gap-2 border border-line px-3 py-1.5 text-xs text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                {f.label}
                <svg viewBox="0 0 10 10" className="w-2" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M1 1l8 8M9 1L1 9" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {visible.length > 0 ? (
        <ul
          aria-label={t("shop.gridLabel")}
          className="mt-8 grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 lg:grid-cols-4 lg:gap-y-4 xl:gap-x-5 xl:gap-y-5"
        >
          {items.map((item) =>
            item.kind === "large" ? (
              <li
                key={`large-${item.product.slug}`}
                aria-hidden="true"
                className={`col-span-2 row-span-2 ${item.side === "left" ? "lg:col-start-1" : "lg:col-start-3"}`}
              >
                <ShopFeature
                  src={lifestyleImage(item.product.slug) ?? ""}
                  alt=""
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </li>
            ) : (
              <li key={item.product.slug}>
                <ShopTile product={item.product} headingLevel="h2" />
              </li>
            ),
          )}
        </ul>
      ) : (
        <div className="mt-8 border border-line bg-surface p-12 text-center">
          <p className="font-serif text-2xl text-cream">{t("shop.empty")}</p>
          <button
            type="button"
            onClick={clear}
            className="mt-6 border border-cream/50 px-6 py-3 text-xs uppercase tracking-[0.22em] text-cream hover:bg-cream hover:text-ink"
          >
            {t("shop.reset")}
          </button>
        </div>
      )}

      <FilterDrawer
        open={open}
        onClose={close}
        count={visible.length}
        query={query}
        onQuery={setQuery}
        sort={sort}
        onSort={setSort}
        selectedCategories={cats}
        onToggleCategory={(c) => setCats((s) => toggle(s, c))}
        selectedBudgets={buds}
        onToggleBudget={(b) => setBuds((s) => toggle(s, b))}
        onClear={clear}
      />
    </div>
  );
}

/** Lee ?categoria= y ?presupuesto= de la URL (enlaces desde la home). Debe ir dentro de <Suspense>. */
export function ShopCatalogFromUrl() {
  const params = useSearchParams();
  const cat = params.get("categoria");
  const bud = params.get("presupuesto");
  const initialCategories = isCategory(cat) ? [cat] : [];
  const initialBudgets = isBudget(bud) ? [bud] : [];
  return (
    <ShopCatalog
      key={`${cat ?? ""}-${bud ?? ""}`}
      initialCategories={initialCategories}
      initialBudgets={initialBudgets}
    />
  );
}
