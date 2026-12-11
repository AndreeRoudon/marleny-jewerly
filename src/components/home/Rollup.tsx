"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RollupProps = {
  /** Cada elemento es una línea que sube desde su propia máscara. */
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
  /** Anima al montar (p. ej. el hero, visible desde el inicio) en vez de al entrar en pantalla. */
  onMount?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Título que "rueda" hacia arriba línea por línea al entrar en pantalla
 * (gesto tomado de Librairie Expérience). Se observa la máscara (visible),
 * no el texto, que empieza escondido debajo de ella.
 */
export function Rollup({ lines, className, lineClassName = "", as: Tag = "h2", delay = 0, onMount = false }: RollupProps) {
  const reduce = useReducedMotion();
  // Si la intro de la home se está mostrando, el hero espera a que termine (~2 s).
  const introWait =
    onMount && typeof document !== "undefined" && document.documentElement.dataset.intro === "pending" ? 2 : 0;
  const variants: Variants = {
    hidden: { y: "125%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 0.9, delay: introWait + delay + i * 0.09, ease } }),
  };

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <motion.span
          key={i}
          className={`-mt-[0.16em] block overflow-hidden pb-[0.06em] pt-[0.16em] ${lineClassName}`}
          initial={reduce ? false : "hidden"}
          {...(onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.2 } })}
        >
          <motion.span className="block" custom={i} variants={variants}>
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  );
}
