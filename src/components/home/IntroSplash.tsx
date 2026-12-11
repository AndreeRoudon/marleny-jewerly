"use client";

import { useEffect, useRef, useState } from "react";
import { BrandLockup } from "../BrandLockup";
import { INTRO_STORAGE_KEY } from "./introKey";

const HOLD_MS = 1150; // tiempo con el nombre al centro
const FLY_MS = 1000; // viaje hacia el header
const FADE_MS = 900; // desaparición del fondo
const EASE_FLY = "cubic-bezier(0.76, 0, 0.24, 1)";

/**
 * Intro de la home (una vez por sesión): nombre de la tienda al centro sobre fondo
 * oscuro, luego viaja a la posición del logo del header mientras el fondo se desvanece.
 * El script de <head> (layout) marca <html data-intro="pending"> solo en la primera
 * carga de "/", así no hay parpadeo y sin JS la intro nunca se muestra.
 */
export function IntroSplash() {
  const [active, setActive] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const skip = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    // Sin la marca del script de <head>, la intro queda oculta por CSS y no hace nada.
    if (html.dataset.intro !== "pending") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animations: Animation[] = [];
    let timer = 0;
    let finished = false;

    const block = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(e.key)) {
        e.preventDefault();
      }
    };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKeys);

    const teardown = () => {
      finished = true;
      window.clearTimeout(timer);
      animations.forEach((a) => a.cancel());
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKeys);
    };

    const finish = () => {
      if (finished) return;
      teardown();
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        /* almacenamiento bloqueado: la intro volverá a verse, sin consecuencias */
      }
      delete html.dataset.intro; // vuelve a mostrar el logo del header
      setActive(false);
    };

    const fly = async () => {
      const el = mark.current;
      const bg = backdrop.current;
      const target = document.querySelector<HTMLElement>("[data-header-logo]");
      if (!el || !bg) return finish();

      if (reduce || !target) {
        const fade = root.current!.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 400,
          easing: "ease-out",
          fill: "forwards",
        });
        animations.push(fade);
        fade.onfinish = finish;
        return;
      }

      await document.fonts?.ready;
      if (finished) return;

      // FLIP: fijamos el emblema sobre el logo del header y partimos de su posición actual.
      const from = el.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const scale = from.width / to.width;
      Object.assign(el.style, {
        left: `${to.left}px`,
        top: `${to.top}px`,
        transformOrigin: "0 0",
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`,
      });

      const move = el.animate(
        [
          { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})` },
          { transform: "translate(0px, 0px) scale(1)" },
        ],
        { duration: FLY_MS, easing: EASE_FLY, fill: "forwards" },
      );
      const fade = bg.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FADE_MS,
        delay: 220,
        easing: "cubic-bezier(0.33, 1, 0.68, 1)",
        fill: "forwards",
      });
      animations.push(move, fade);
      move.onfinish = finish;
    };

    skip.current = finish;
    timer = window.setTimeout(fly, reduce ? 500 : HOLD_MS);
    return teardown;
  }, []);

  if (!active) return null;

  return (
    <div
      ref={root}
      id="intro"
      className="intro fixed inset-0 z-[100] cursor-pointer"
      aria-hidden="true"
      onPointerDown={() => skip.current()}
    >
      <div ref={backdrop} className="intro-backdrop absolute inset-0" />
      <div ref={mark} className="intro-mark fixed flex items-center gap-3">
        <div className="intro-reveal flex items-center gap-3">
          <BrandLockup />
        </div>
      </div>
    </div>
  );
}
