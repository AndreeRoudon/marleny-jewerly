"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Lightbox, type LightboxImage } from "./Lightbox";

/** Galería de la ficha: cada foto se abre a pantalla completa con zoom (como Tiffany). */
export function ProductGallery({ images }: { images: readonly LightboxImage[] }) {
  const t = useTranslations("lightbox");
  const [index, setIndex] = useState<number | null>(null);
  const double = images.length > 1;

  return (
    <>
      <div className={`grid gap-3 ${double ? "lg:grid-cols-2" : ""}`}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t("open", { n: i + 1 })}
            className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes={double ? "(min-width: 1024px) 28vw, (min-width: 768px) 52vw, 100vw" : "(min-width: 768px) 52vw, 100vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            <span className="absolute right-3 top-3 flex size-9 items-center justify-center bg-ink/75 text-cream transition-colors group-hover:bg-cream group-hover:text-ink" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 2h6v6M8 18H2v-6M18 2l-6.5 6.5M2 18l6.5-6.5" />
              </svg>
            </span>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  );
}
