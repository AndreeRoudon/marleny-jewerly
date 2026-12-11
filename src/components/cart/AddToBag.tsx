"use client";

import { useTranslations } from "next-intl";
import { useCart } from "@/lib/cart";
import type { ProductSlug } from "@/lib/products";

/** Añade la pieza a la bolsa y abre el panel. */
export function AddToBag({ slug }: { slug: ProductSlug }) {
  const t = useTranslations("product");
  const { add, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => {
        add(slug);
        setOpen(true);
      }}
      className="inline-flex h-14 items-center justify-center gap-3 bg-cream px-6 text-xs uppercase tracking-[0.24em] text-ink transition-colors hover:bg-white"
    >
      <svg viewBox="0 0 20 22" className="w-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M3 7h14l-1 14H4L3 7Z" />
        <path d="M7 9V5a3 3 0 0 1 6 0v4" />
      </svg>
      {t("addToBag")}
    </button>
  );
}
