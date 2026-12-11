import { Logo } from "./Logo";

/** Emblema + nombre. Compartido por el header y la intro para que coincidan al píxel. */
export function BrandLockup() {
  return (
    <>
      <Logo className="h-11 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-[0.22em] text-cream">MARLENY</span>
        <span className="mt-1 text-[0.6rem] uppercase tracking-[0.42em] text-muted">Joyería</span>
      </span>
    </>
  );
}
