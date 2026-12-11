import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { formatPrice } from "@/lib/format";
import { categories, productImage, products } from "@/lib/products";
import { ArrowRight } from "../icons";
import { Rollup } from "./Rollup";

/** Selección para el carrusel: alterna categorías para que se vea variado. */
function railProducts() {
  const byCat = categories.map((c) => products.filter((p) => p.category === c));
  const out = [];
  for (let i = 0; out.length < 16; i += 1) {
    let added = false;
    for (const list of byCat) {
      if (list[i] && out.length < 16) {
        out.push(list[i]);
        added = true;
      }
    }
    if (!added) break;
  }
  return out;
}

/**
 * Carrusel infinito de piezas (como el de Librairie Expérience): avanza solo,
 * se detiene al pasar el mouse; sin movimiento si el usuario lo pide.
 */
export async function ProductRail() {
  const t = await getTranslations();
  const list = railProducts();

  const card = (p: (typeof list)[number], hidden: boolean) => {
    const name = t(`products.items.${p.slug}`);
    return (
      <li key={`${p.slug}-${hidden ? "b" : "a"}`} className="w-[clamp(11rem,17vw,16rem)] shrink-0" aria-hidden={hidden || undefined}>
        <Link href={`/tienda/${p.slug}`} tabIndex={hidden ? -1 : undefined} className="group block">
          <div className="relative aspect-[4/5] overflow-hidden bg-raised">
            <Image
              src={productImage(p.slug)}
              alt={hidden ? "" : name}
              fill
              sizes="(min-width: 768px) 17vw, 45vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
            />
          </div>
          <p className="mt-3 truncate text-sm text-cream">{name}</p>
          <p className="text-sm text-muted">{formatPrice(p.price)}</p>
        </Link>
      </li>
    );
  };

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-[120rem] flex-col items-center px-4 text-center md:px-8">
        <Rollup className="display text-[clamp(3.5rem,11vw,10rem)] text-cream" lines={[t("rail.titleLine1"), t("rail.titleLine2")]} />
        <p className="mt-6 max-w-lg text-muted md:text-lg">{t("rail.text")}</p>
        <Link
          href="/tienda"
          className="mt-8 inline-flex items-center gap-3 border border-cream/60 px-7 py-4 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:bg-cream hover:text-ink"
        >
          {t("rail.cta")}
          <ArrowRight className="w-7" />
        </Link>
      </div>

      <div className="rail mt-14 overflow-hidden md:mt-20" role="region" aria-label={t("rail.region")}>
        <ul className="rail-track flex w-max gap-4 md:gap-6">
          {list.map((p) => card(p, false))}
          {list.map((p) => card(p, true))}
        </ul>
      </div>
    </section>
  );
}
