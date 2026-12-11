"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { productImage } from "@/lib/products";
import { whatsappUrl } from "@/lib/site";
import { ArrowRight, WhatsAppIcon } from "../icons";

/** Panel de la bolsa: entra desde la derecha con el gesto de la "bolsa" de Alpacha. */
export function BagDrawer() {
  const t = useTranslations();
  const { lines, count, total, open, setOpen, setQty, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      previous?.focus();
    };
  }, [open, setOpen]);

  const message = [
    t("bag.messageIntro"),
    ...lines.map((l) =>
      t("bag.messageLine", {
        qty: l.qty,
        name: t(`products.items.${l.product.slug}`),
        price: formatPrice(l.product.price * l.qty),
      }),
    ),
    t("bag.messageTotal", { total: formatPrice(total) }),
  ].join("\n");

  const qtyBtn =
    "flex size-8 items-center justify-center text-cream/80 transition-colors hover:text-cream disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div className={`drawer drawer--right ${open ? "is-open" : ""}`} inert={!open}>
      <div className="drawer-veil" onClick={close} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-labelledby={titleId} className="drawer-panel">
        <header className="drawer-step flex items-center justify-between border-b border-line px-6 py-6 md:px-8">
          <h2 id={titleId} className="font-serif text-3xl text-cream">
            {t("bag.title")} {count > 0 && <span className="text-muted">({count})</span>}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={t("bag.close")}
            className="group flex size-10 items-center justify-center text-cream"
          >
            <svg viewBox="0 0 22 22" className="w-5 transition-transform duration-400 ease-out group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3l16 16M19 3L3 19" />
            </svg>
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-step flex flex-1 flex-col justify-center px-6 md:px-8">
            <p className="font-serif text-4xl leading-tight text-cream">{t("bag.empty")}</p>
            <p className="mt-4 max-w-sm text-muted">{t("bag.emptyText")}</p>
            <Link
              href="/tienda"
              onClick={close}
              className="mt-8 inline-flex h-13 w-fit items-center gap-3 bg-cream px-6 text-xs uppercase tracking-[0.24em] text-ink transition-colors hover:bg-white"
            >
              {t("bag.browse")}
              <ArrowRight className="w-6" />
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-step min-h-0 flex-1 divide-y divide-line overflow-y-auto px-6 md:px-8">
              {lines.map(({ product, qty }) => {
                const name = t(`products.items.${product.slug}`);
                return (
                  <li key={product.slug} className="flex gap-4 py-5">
                    <Link href={`/tienda/${product.slug}`} onClick={close} className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-raised">
                      <Image src={productImage(product.slug)} alt={name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <Link href={`/tienda/${product.slug}`} onClick={close} className="font-serif text-lg leading-tight text-cream hover:underline">
                          {name}
                        </Link>
                        <p className="shrink-0 text-sm text-cream">{formatPrice(product.price * qty)}</p>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">{t(`categories.${product.category}`)}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-line" role="group" aria-label={t("bag.qty", { name })}>
                          <button type="button" className={qtyBtn} onClick={() => setQty(product.slug, qty - 1)} aria-label={t("bag.decrease", { name })}>
                            −
                          </button>
                          <span className="w-7 text-center text-sm tabular-nums text-cream" aria-live="polite">{qty}</span>
                          <button type="button" className={qtyBtn} onClick={() => setQty(product.slug, qty + 1)} disabled={qty >= 20} aria-label={t("bag.increase", { name })}>
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(product.slug)}
                          aria-label={t("bag.remove", { name })}
                          className="text-xs text-muted underline underline-offset-4 hover:text-cream"
                        >
                          {t("bag.removeShort")}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="drawer-step border-t border-line px-6 py-6 md:px-8">
              <div className="flex items-baseline justify-between">
                <p className="text-xs uppercase tracking-[0.24em] text-cream">{t("bag.total")}</p>
                <p className="font-serif text-2xl text-cream">{formatPrice(total)}</p>
              </div>
              <p className="mt-2 text-sm text-muted">{t("bag.note")}</p>
              <a
                href={whatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex h-14 items-center justify-between gap-3 bg-cream px-6 text-xs uppercase tracking-[0.24em] text-ink transition-colors hover:bg-white"
              >
                <span className="flex items-center gap-3">
                  <WhatsAppIcon className="size-4" />
                  {t("bag.order")}
                </span>
                <ArrowRight className="w-6" />
              </a>
              <button
                type="button"
                onClick={close}
                className="mt-4 w-full text-center text-xs uppercase tracking-[0.2em] text-muted underline-offset-4 hover:text-cream hover:underline"
              >
                {t("bag.keepShopping")}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

/** Botón "Bolsa" del header con su contador (estilo Alpacha). */
export function BagButton({ className = "" }: { className?: string }) {
  const t = useTranslations();
  const { count, ready, setOpen } = useCart();
  const shown = ready ? count : 0;
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-haspopup="dialog"
      aria-label={t("nav.bagOpen", { count: shown })}
      className={`inline-flex items-center gap-2.5 py-2 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:text-gold ${className}`}
    >
      <svg viewBox="0 0 20 22" className="w-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <path d="M3 7h14l-1 14H4L3 7Z" />
        <path d="M7 9V5a3 3 0 0 1 6 0v4" />
      </svg>
      <span className="hidden sm:inline">{t("nav.bag")}</span>
      <span className="min-w-6 border border-current px-1.5 py-0.5 text-center text-[0.65rem] leading-none tabular-nums tracking-normal">
        {shown}
      </span>
    </button>
  );
}
