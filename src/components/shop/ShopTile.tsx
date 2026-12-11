"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { type Product, productImage } from "@/lib/products";
import { ArrowRight } from "../icons";
import { Lightbox } from "./Lightbox";

type ShopTileProps = {
  product: Product;
  headingLevel?: "h2" | "h3";
  sizes?: string;
};

const SIZES = "(min-width: 1280px) 22vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

/**
 * Tile de catálogo. En escritorio, al pasar el mouse aparece una tarjeta (como Tiffany)
 * con la misma imagen, el nombre, el precio, "Ver detalles" y un botón para ampliar.
 * En pantallas táctiles la info va debajo de la imagen.
 */
export function ShopTile({ product, headingLevel: Heading = "h2", sizes = SIZES }: ShopTileProps) {
  const t = useTranslations();
  const [zoom, setZoom] = useState<number | null>(null);
  const name = t(`products.items.${product.slug}`);
  const category = t(`categories.${product.category}`);
  const price = formatPrice(product.price);
  const href = `/tienda/${product.slug}`;
  const src = productImage(product.slug);
  const alt = t("product.imageAlt", { name });

  return (
    <div className="tile relative h-full">
      <Link href={href} className="tile-base block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
        <div className="relative aspect-[4/5] overflow-hidden bg-raised">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
        <div className="tile-caption px-1 pt-3">
          <Heading className="font-serif text-lg leading-tight text-cream">{name}</Heading>
          <p className="mt-0.5 text-xs text-muted">{category}</p>
          <p className="mt-1 font-serif text-base text-cream">{price}</p>
        </div>
      </Link>

      {/* Tarjeta al pasar el mouse (solo puntero fino) */}
      <div className="tile-card" aria-hidden="true">
        <div className="relative">
          <Link href={href} tabIndex={-1} className="block">
            <div className="relative aspect-[4/5] overflow-hidden bg-raised">
              <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
            </div>
          </Link>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setZoom(0)}
            aria-label={t("shop.zoom")}
            className="absolute right-3 top-3 flex size-9 items-center justify-center bg-ink/75 text-cream transition-colors hover:bg-cream hover:text-ink"
          >
            <svg viewBox="0 0 20 20" className="w-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M12 2h6v6M8 18H2v-6M18 2l-6.5 6.5M2 18l6.5-6.5" />
            </svg>
          </button>
        </div>
        <p className="mt-4 font-serif text-xl leading-snug text-cream">{name}</p>
        <p className="mt-1 text-xs text-muted">
          {category} · <span className="font-serif text-sm text-cream">{price}</span>
        </p>
        <Link
          href={href}
          tabIndex={-1}
          className="mt-4 flex h-12 items-center justify-center gap-3 border border-cream/70 text-[0.7rem] uppercase tracking-[0.22em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
        >
          {t("shop.viewProduct")}
          <ArrowRight className="w-6" />
        </Link>
      </div>

      <Lightbox images={[{ src, alt }]} index={zoom} onClose={() => setZoom(null)} onIndex={setZoom} />
    </div>
  );
}

/** Foto grande con modelo: decorativa en la grilla, fija y no clicable. */
export function ShopFeature({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] h-full w-full overflow-hidden bg-raised md:aspect-auto">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
