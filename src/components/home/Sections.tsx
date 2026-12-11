import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { type Category, type ProductSlug, productImage } from "@/lib/products";
import { Reveal } from "../Reveal";
import { ArrowRight } from "../icons";
import { Rollup } from "./Rollup";

export async function Banner() {
  const t = await getTranslations("banner");
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
        <Image
          src="/images/brilla-siempre.webp"
          alt={t("imageAlt")}
          fill
          sizes="100vw"
          className="-z-20 object-cover object-top"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[120rem] px-4 pb-8 md:px-8 md:pb-12">
          <h2 className="flex flex-wrap items-end justify-between gap-x-10 text-cream">
            <Rollup as="span" className="display block text-[clamp(4rem,15vw,15rem)]" lines={[t("wordLeft")]} />
            <em className="font-serif text-[clamp(3rem,9vw,9rem)] font-normal leading-none text-gold">{t("wordRight")}</em>
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
            <p className="max-w-md text-sm leading-relaxed text-cream/85">{t("text")}</p>
            <Link
              href="/tienda?categoria=pulseras"
              className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-cream underline-offset-8 hover:underline"
            >
              {t("cta")}
              <ArrowRight className="w-7" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function Statement() {
  const t = await getTranslations("statement");
  return (
    <section className="py-24 text-center md:py-36">
      <div className="mx-auto max-w-[120rem] px-4 md:px-8">
        <Rollup
          as="p"
          className="display text-[clamp(3.4rem,12vw,12rem)] text-cream"
          lines={[t("line1"), t("line2")]}
        />
        <Reveal delay={0.25}>
          <em className="mt-2 block font-serif text-[clamp(3rem,9vw,9rem)] font-normal leading-none text-gold">{t("accent")}</em>
        </Reveal>
      </div>
    </section>
  );
}

const categoryTiles: { category: Category; image: ProductSlug }[] = [
  { category: "juegos", image: "juego-corazon-rubi" },
  { category: "collares", image: "collar-cruz-clasica" },
  { category: "pulseras", image: "pulsera-dijes-de-la-suerte" },
];

export async function Categories() {
  const t = await getTranslations();
  return (
    <section id="categorias" className="scroll-mt-18 pb-20 md:pb-28">
      <div className="mx-auto flex max-w-[120rem] flex-wrap items-end gap-x-5 gap-y-1 px-4 md:px-8">
        <Rollup className="display text-[clamp(3.4rem,9vw,8.5rem)] text-cream" lines={[t("categoriesSection.titleStart")]} />
        <em className="pb-[0.12em] font-serif text-[clamp(2.6rem,6vw,6rem)] font-normal leading-none text-gold">
          {t("categoriesSection.titleAccent")}
        </em>
      </div>
      {/* Pleno ancho, sin márgenes: en móvil se desliza en horizontal, en escritorio 3 columnas. */}
      <ul className="mt-12 flex snap-x snap-mandatory gap-px overflow-x-auto border-y border-line bg-line [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {categoryTiles.map((tile) => (
          <li key={tile.category} className="w-[82vw] shrink-0 snap-start bg-ink md:w-auto">
            <Link
              href={`/tienda?categoria=${tile.category}`}
              className="group relative isolate flex aspect-[4/5] items-end overflow-hidden p-6 md:p-8"
            >
              <Image
                src={productImage(tile.image)}
                alt=""
                fill
                sizes="(min-width: 768px) 34vw, 82vw"
                className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              <div
                className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"
                aria-hidden="true"
              />
              <h3 className="flex w-full items-center justify-between gap-4 font-serif text-3xl leading-none text-cream md:text-4xl">
                {t(`categories.${tile.category}`)}
                <ArrowRight className="w-8 shrink-0 text-cream transition-transform duration-300 group-hover:translate-x-1" />
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
