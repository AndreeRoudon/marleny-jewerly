"use client";

import { useTranslations } from "next-intl";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { type BudgetId, budgets, type Category, categories } from "@/lib/products";

export type Sort = "featured" | "priceAsc" | "priceDesc" | "name";

export const sorts: { value: Sort; label: "sortFeatured" | "sortPriceAsc" | "sortPriceDesc" | "sortName" }[] = [
  { value: "featured", label: "sortFeatured" },
  { value: "priceAsc", label: "sortPriceAsc" },
  { value: "priceDesc", label: "sortPriceDesc" },
  { value: "name", label: "sortName" },
];

type FilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  count: number;
  query: string;
  onQuery: (value: string) => void;
  sort: Sort;
  onSort: (value: Sort) => void;
  selectedCategories: ReadonlySet<Category>;
  onToggleCategory: (value: Category) => void;
  selectedBudgets: ReadonlySet<BudgetId>;
  onToggleBudget: (value: BudgetId) => void;
  onClear: () => void;
};

function Section({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-line">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between py-5 text-left text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:text-gold"
      >
        {title}
        <svg viewBox="0 0 12 8" className="accordion-chevron w-3 text-cream" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M1 1.5 6 6.5l5-5" />
        </svg>
      </button>
      <div id={id} className="accordion-body">
        <div>
          <div className="space-y-1 pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Option({
  type,
  checked,
  label,
  name,
  onChange,
}: {
  type: "checkbox" | "radio";
  checked: boolean;
  label: string;
  name: string;
  onChange: () => void;
}) {
  return (
    <label className="group flex cursor-pointer items-center justify-between gap-4 py-2 text-sm text-cream/85 hover:text-cream">
      {label}
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={`relative flex size-4 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold ${
          type === "radio" ? "rounded-full" : ""
        } ${checked ? "border-cream/50 bg-cream" : "border-cream/40 group-hover:border-cream"}`}
      >
        {checked &&
          (type === "radio" ? (
            <span className="size-1.5 rounded-full bg-ink" />
          ) : (
            <svg viewBox="0 0 12 10" className="w-2.5 text-ink" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m1 5 3.5 3.5L11 1.5" />
            </svg>
          ))}
      </span>
    </label>
  );
}

/** Panel lateral de filtros (estructura Dinh Van, gesto de entrada de la "bolsa" Alpacha). */
export function FilterDrawer(props: FilterDrawerProps) {
  const t = useTranslations();
  const { open, onClose } = props;
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      previous?.focus();
    };
  }, [open, onClose]);

  return (
    <div className={`drawer ${open ? "is-open" : ""}`} inert={!open}>
      <div className="drawer-veil" onClick={onClose} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-labelledby={titleId} className="drawer-panel">
        <header className="drawer-step flex items-center justify-between border-b border-line px-6 py-6 md:px-8">
          <h2 id={titleId} className="font-serif text-3xl text-cream">
            {t("shop.drawerTitle")}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("shop.close")}
            className="group flex size-10 items-center justify-center text-cream hover:text-gold"
          >
            <svg viewBox="0 0 22 22" className="w-5 transition-transform duration-400 ease-out group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3l16 16M19 3L3 19" />
            </svg>
          </button>
        </header>

        <div className="drawer-step min-h-0 flex-1 overflow-y-auto px-6 md:px-8">
          <div className="border-b border-line py-5">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-cream">{t("shop.searchTitle")}</span>
              <input
                type="search"
                value={props.query}
                onChange={(e) => props.onQuery(e.target.value)}
                placeholder={t("shop.searchPlaceholder")}
                aria-label={t("shop.searchLabel")}
                className="mt-3 h-11 w-full border-b border-cream/30 bg-transparent text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
            </label>
          </div>

          <Section title={t("shop.sortTitle")} defaultOpen>
            {sorts.map((s) => (
              <Option
                key={s.value}
                type="radio"
                name="orden"
                label={t(`shop.${s.label}`)}
                checked={props.sort === s.value}
                onChange={() => props.onSort(s.value)}
              />
            ))}
          </Section>

          <Section title={t("shop.categoryTitle")} defaultOpen>
            {categories.map((c) => (
              <Option
                key={c}
                type="checkbox"
                name="categoria"
                label={t(`categories.${c}`)}
                checked={props.selectedCategories.has(c)}
                onChange={() => props.onToggleCategory(c)}
              />
            ))}
          </Section>

          <Section title={t("shop.budgetTitle")} defaultOpen={props.selectedBudgets.size > 0}>
            {budgets.map((b) => (
              <Option
                key={b.id}
                type="checkbox"
                name="presupuesto"
                label={t(`budgets.${b.id}`)}
                checked={props.selectedBudgets.has(b.id)}
                onChange={() => props.onToggleBudget(b.id)}
              />
            ))}
          </Section>
        </div>

        <footer className="drawer-step grid gap-3 border-t border-line px-6 py-6 md:px-8">
          <button
            type="button"
            onClick={onClose}
            disabled={props.count === 0}
            className="h-13 bg-cream px-6 text-xs uppercase tracking-[0.24em] text-ink transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("shop.apply", { count: props.count })}
          </button>
          <button
            type="button"
            onClick={props.onClear}
            className="h-13 border border-cream/40 px-6 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:border-cream hover:text-gold"
          >
            {t("shop.clear")}
          </button>
        </footer>
      </aside>
    </div>
  );
}
