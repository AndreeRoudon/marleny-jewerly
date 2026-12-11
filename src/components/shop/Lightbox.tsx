"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type LightboxImage = { src: string; alt: string };

type LightboxProps = {
  images: readonly LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
};

const ZOOM = 2.4;

/**
 * Visor a pantalla completa (como Tiffany): imagen entera; un clic acerca y el
 * zoom sigue al puntero; otro clic aleja. Flechas para cambiar de imagen, Esc para cerrar.
 */
export function Lightbox({ images, index, onClose, onIndex }: LightboxProps) {
  const t = useTranslations("lightbox");
  const open = index !== null;
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      setZoomed(false);
      onIndex((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length > 1) go(1);
      if (e.key === "ArrowLeft" && images.length > 1) go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      setZoomed(false);
      previous?.focus();
    };
  }, [open, onClose, go, images.length]);

  if (!open) return null;
  const image = images[index];

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const arrow = "absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center border border-cream/30 bg-ink/70 text-cream transition-colors hover:border-cream hover:text-gold";

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={image.alt} className="lightbox fixed inset-0 z-[120] bg-ink/95">
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t("close")}
        className="group absolute right-4 top-4 z-10 flex size-12 items-center justify-center text-cream hover:text-gold md:right-8 md:top-6"
      >
        <svg viewBox="0 0 22 22" className="w-6 transition-transform duration-300 group-hover:rotate-90" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 3l16 16M19 3L3 19" />
        </svg>
      </button>

      <div
        className={`absolute inset-x-4 bottom-16 top-20 overflow-hidden md:inset-x-24 md:bottom-20 md:top-20 ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
        onClick={() => setZoomed((z) => !z)}
        onPointerMove={zoomed ? follow : undefined}
        onPointerDown={follow}
      >
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          quality={75}
          className="lightbox-img object-contain"
          style={{ transform: zoomed ? `scale(${ZOOM})` : "none", transformOrigin: origin }}
        />
      </div>

      {images.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label={t("prev")} className={`${arrow} left-4 md:left-8`}>
            <svg viewBox="0 0 12 20" className="w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M11 1 2 10l9 9" />
            </svg>
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t("next")} className={`${arrow} right-4 md:right-8`}>
            <svg viewBox="0 0 12 20" className="w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m1 1 9 9-9 9" />
            </svg>
          </button>
        </>
      )}

      <p className="absolute inset-x-0 bottom-6 text-center text-xs uppercase tracking-[0.22em] text-muted" aria-live="polite">
        {images.length > 1 ? `${index + 1} / ${images.length} · ` : ""}
        {zoomed ? t("zoomOut") : t("zoomIn")}
      </p>
    </div>,
    document.body,
  );
}
