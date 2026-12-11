import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import {
  type Product,
  type ProductSlug,
  budgets,
  inBudget,
  productImage,
  products,
} from "@/lib/products";
import { Reveal } from "../Reveal";
import { ArrowRight } from "../icons";
import { Rollup } from "./Rollup";

/** Imágenes ya usadas en otras secciones de la home: se evitan para variar. */
const usedElsewhere = new Set<ProductSlug>([
  "juego-arbol-de-la-vida",
  "juego-corazon-rubi",
  "collar-cruz-clasica",
  "pulsera-dijes-de-la-suerte",
]);

/** Ligeras inclinaciones, como las fotos enmarcadas de Librairie Expérience. */
const tilts = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2"];

type Tile = { href: string; title: string; text: string; image: ProductSlug };

export async function Gifts() {
  const t = await getTranslations();
  const taken = new Set(usedElsewhere);

  // Primera pieza del catálogo que cumpla la condición y no se haya mostrado aún.
  const pick = (match: (p: Product) => boolean): ProductSlug | null => {
    const found = products.find((p) => match(p) && !taken.has(p.slug)) ?? products.find(match);
    if (!found) return null;
    taken.add(found.slug);
    return found.slug;
  };

  const tiles: Tile[] = [];
  for (const b of budgets) {
    const count = products.filter((p) => inBudget(p.price, b.id)).length;
    const image = pick((p) => inBudget(p.price, b.id));
    if (count === 0 || !image) continue; // un tramo vacío no se muestra
    tiles.push({
      href: `/tienda?presupuesto=${b.id}`,
      title: t(`budgets.${b.id}`),
      text: t("gifts.count", { count }),
      image,
    });
  }
  const setImage = pick((p) => p.category === "juegos");
  if (setImage) {
    tiles.push({
      href: "/tienda?categoria=juegos",
      title: t("gifts.setsTitle"),
      text: t("gifts.setsText"),
      image: setImage,
    });
  }

  return (
    <section aria-label={t("gifts.region")} className="py-20 md:py-28">
      <div className="mx-auto flex max-w-[120rem] flex-col items-center px-4 text-center md:px-8">
        <Rollup className="display text-[clamp(3.5rem,11vw,10rem)] text-cream" lines={[t("gifts.titleStart")]} />
        <em className="-mt-[0.1em] font-serif text-[clamp(3rem,8vw,8rem)] font-normal leading-none text-gold">{t("gifts.titleAccent")}</em>
        <p className="mt-6 max-w-lg text-muted md:text-lg">{t("gifts.text")}</p>
      </div>
      <div className="mx-auto max-w-[120rem] px-4 md:px-8">
      <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-8 lg:grid-cols-4">
        {tiles.map((tile, i) => (
          <li key={tile.href}>
            <Reveal delay={i * 0.08}>
              <Link href={tile.href} className={`gift-card group block border border-cream/25 bg-surface p-3 md:p-4 ${tilts[i % tilts.length]}`}>
                <div className="relative aspect-[4/5] overflow-hidden bg-raised">
                  <Image
                    src={productImage(tile.image)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 18rem, 46vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl leading-tight text-cream md:text-2xl">
                  {tile.title}
                </h3>
                <p className="mt-1 flex items-center justify-between gap-3 text-sm text-muted">
                  {tile.text}
                  <ArrowRight className="w-6 shrink-0 text-cream transition-transform duration-300 group-hover:translate-x-1" />
                </p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
