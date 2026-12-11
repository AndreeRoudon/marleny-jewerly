import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { ComponentType, ReactNode } from "react";
import { site, whatsappUrl } from "@/lib/site";
import { ChatIcon, GemIcon, StoreIcon, WalletIcon } from "./icons";

type Item = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  wrap?: (children: ReactNode) => ReactNode;
};

const linkClass =
  "block h-full transition-colors hover:bg-raised focus-visible:bg-raised";

/** Bandeau de reassurance: solo hechos confirmados de la tienda (ver PRODUCT.md). */
export async function Reassurance() {
  const t = await getTranslations("reassurance");
  const tw = await getTranslations("whatsapp");

  const items: Item[] = [
    { icon: WalletIcon, title: t("paymentTitle"), text: t("paymentText") },
    {
      icon: ChatIcon,
      title: t("whatsappTitle"),
      text: t("whatsappText"),
      wrap: (children) => (
        <a
          href={whatsappUrl(tw("general"))}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {children}
        </a>
      ),
    },
    {
      icon: StoreIcon,
      title: t("storeTitle"),
      text: t("storeText"),
      wrap: (children) => (
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {children}
        </a>
      ),
    },
    {
      icon: GemIcon,
      title: t("varietyTitle"),
      text: t("varietyText"),
      wrap: (children) => (
        <Link href="/tienda" className={linkClass}>
          {children}
        </Link>
      ),
    },
  ];

  return (
    <section aria-label={t("label")} className="border-t border-line">
      <ul className="container-site grid grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text, wrap }, i) => {
          const body = (
            <div className="flex h-full flex-col items-center px-3 py-10 text-center md:px-6 md:py-12">
              <Icon className="size-9 text-cream" />
              <p className="mt-5 font-serif text-xl leading-tight text-cream md:text-2xl">{title}</p>
              <p className="mt-2 max-w-[22ch] text-sm leading-relaxed text-muted">{text}</p>
            </div>
          );
          const borders = [
            "border-line",
            i % 2 === 0 ? "border-r" : "",
            i < 2 ? "border-b lg:border-b-0" : "",
            i === 1 ? "lg:border-r" : "",
          ].join(" ");
          return (
            <li key={title} className={borders}>
              {wrap ? wrap(body) : body}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
