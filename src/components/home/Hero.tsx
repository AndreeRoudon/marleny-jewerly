import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { lifestyleImage } from "@/lib/products";
import { ArrowRight } from "../icons";
import { Rollup } from "./Rollup";

/** Etiquetas sueltas e inclinadas alrededor de la foto, como en Librairie Expérience. */
const tags = [
  { key: "tagCity", className: "left-[4%] top-[34%] -rotate-6 md:left-[14%]" },
  { key: "tagHours", className: "right-[3%] top-[22%] rotate-[5deg] md:right-[13%]" },
  { key: "tagPayment", className: "bottom-[30%] left-[6%] rotate-[4deg] md:left-[18%]" },
  { key: "tagModels", className: "bottom-[22%] right-[5%] -rotate-3 md:right-[16%]" },
] as const;

export async function Hero() {
  const t = await getTranslations("hero");
  const photo = lifestyleImage("juego-corazon-rubi") ?? "";

  return (
    <section className="relative overflow-hidden pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="relative mx-auto max-w-[120rem] px-4 md:px-8">
        <h1 className="sr-only">{`${t("titleLine1")} ${t("titleLine2")}`}</h1>
        <div className="relative flex flex-col items-center">
          <div aria-hidden="true" className="relative z-10">
            <Rollup
              as="p"
              onMount
              delay={0.2}
              className="display hero-title text-center text-[clamp(4.6rem,min(21vw,31vh),21rem)] text-cream"
              lines={[t("titleLine1")]}
            />
          </div>

          {/* Foto en arco entre las dos palabras, que la tocan por arriba y por abajo */}
          <div aria-hidden="true" className="relative z-0 -mt-[11vw] w-[min(62vw,24rem)] md:-mt-[min(8vw,11vh)] md:w-[min(28vw,36vh)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px]">
              <Image
                src={photo}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 768px) 30vw, 62vw"
                className="object-cover"
              />
            </div>
          </div>

          <div aria-hidden="true" className="relative z-10 -mt-[11vw] md:-mt-[min(8vw,11vh)]">
            <Rollup
              as="p"
              onMount
              delay={0.32}
              className="display hero-title text-center text-[clamp(4.6rem,min(21vw,31vh),21rem)] text-cream"
              lines={[t("titleLine2")]}
            />
          </div>

          <ul aria-label={t("tagsLabel")}>
            {tags.map((tag) => (
              <li
                key={tag.key}
                className={`hero-tag absolute z-20 hidden border border-cream/70 bg-ink px-3.5 py-2 text-[0.68rem] uppercase tracking-[0.2em] text-cream sm:block ${tag.className}`}
              >
                {t(tag.key)}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center gap-8 text-center md:mt-14 md:flex-row md:justify-between md:text-left">
          <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">{t("intro")}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-3 bg-cream px-7 py-4 text-xs uppercase tracking-[0.24em] text-ink transition-colors hover:bg-white"
            >
              {t("cta")}
              <ArrowRight className="w-7" />
            </Link>
            <a href="#categorias" className="text-xs uppercase tracking-[0.24em] text-cream/80 underline-offset-8 hover:text-cream hover:underline">
              {t("discover")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
