"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product, type ProductSlug, productSlugs } from "./products";

const STORAGE_KEY = "mj-bolsa";
const MAX_QTY = 20;

export type CartLine = { product: Product; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  /** false hasta leer el almacenamiento local (evita diferencias servidor/cliente). */
  ready: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: ProductSlug) => void;
  setQty: (slug: ProductSlug, qty: number) => void;
  remove: (slug: ProductSlug) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

type Stored = Partial<Record<ProductSlug, number>>;

function read(): Stored {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Stored = {};
    for (const [slug, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if ((productSlugs as readonly string[]).includes(slug) && typeof qty === "number" && qty > 0) {
        out[slug as ProductSlug] = Math.min(Math.floor(qty), MAX_QTY);
      }
    }
    return out;
  } catch {
    return {};
  }
}

/** Bolsa de compra (sin pago todavía): se guarda en el navegador y se envía por WhatsApp. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Stored>({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Lectura única del almacenamiento local tras montar (no existe en el servidor).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(read());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* almacenamiento bloqueado: la bolsa vive solo en esta visita */
    }
  }, [items, ready]);

  const add = useCallback((slug: ProductSlug) => {
    setItems((s) => ({ ...s, [slug]: Math.min((s[slug] ?? 0) + 1, MAX_QTY) }));
  }, []);
  const setQty = useCallback((slug: ProductSlug, qty: number) => {
    setItems((s) => {
      const next = { ...s };
      if (qty <= 0) delete next[slug];
      else next[slug] = Math.min(qty, MAX_QTY);
      return next;
    });
  }, []);
  const remove = useCallback((slug: ProductSlug) => setQty(slug, 0), [setQty]);

  const value = useMemo<CartContextValue>(() => {
    const lines = Object.entries(items).flatMap(([slug, qty]) => {
      const product = getProduct(slug);
      return product && qty ? [{ product, qty }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      ready,
      open,
      setOpen,
      add,
      setQty,
      remove,
    };
  }, [items, ready, open, add, setQty, remove]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
