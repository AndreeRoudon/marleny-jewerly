import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { lifestyleImage } from "@/lib/products";
import { Reveal } from "../Reveal";
import { ArrowRight } from "../icons";
import { Rollup } from "./Rollup";

const steps = ["step1", "step2", "step3"] as const;

/**
 * Aplat claro (como los bloques de color de Librairie Expérience): rompe el fondo
 * oscuro una sola vez en la página y explica cómo comprar con la bolsa.
 */
export async function HowToBuy() {
  const t = await getTranslations("howto");
  const photo = lifestyleImage("pulsera-dijes-de-la-suerte") ?? "";

  return (
    <section className="bg-cream text-ink">
      <div className="mx-auto grid max-w-[120rem] items-stretch md:grid-cols-2">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[44rem]">
          <Image src={photo} alt={t("imageAlt")} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="flex flex-col justify-center px-6 py-16 md:px-14 md:py-24 lg:px-20">
          <Rollup className="display text-[clamp(3.2rem,7vw,7rem)]" lines={[t("titleLine1"), t("titleLine2")]} />
          <Reveal>
          <ol className="mt-10 border-t border-ink/20">
            {steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-ink/20 py-6 md:grid-cols-[6rem_1fr]">
                  <span className="display text-[clamp(2.5rem,4vw,3.75rem)] tabular-nums text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight md:text-3xl">{t(`${step}Title`)}</span>
                    <span className="mt-1 block text-ink/70">{t(`${step}Text`)}</span>
                  </span>
                </li>
            ))}
          </ol>
          </Reveal>
          <Link
            href="/tienda"
            className="mt-10 inline-flex w-fit items-center gap-3 bg-ink px-7 py-4 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:bg-black"
          >
            {t("cta")}
            <ArrowRight className="w-7" />
          </Link>
        </div>
      </div>
    </section>
  );
}
