import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { AddToBag } from "@/components/cart/AddToBag";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { ShopTile } from "@/components/shop/ShopTile";
import { ArrowRight, ChatIcon, StoreIcon, WalletIcon, WhatsAppIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";
import { getProduct, lifestyleImage, productImage, products } from "@/lib/products";
import { site, whatsappUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const t = await getTranslations();
  const name = t(`products.items.${product.slug}`);
  return {
    title: name,
    description: t("product.metaDescription", { name, price: formatPrice(product.price) }),
    alternates: { canonical: `/tienda/${product.slug}` },
    openGraph: { images: [{ url: productImage(product.slug), width: 1200, height: 1500 }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations();
  const name = t(`products.items.${product.slug}`);
  const category = t(`categories.${product.category}`);
  const price = formatPrice(product.price);
  const worn = lifestyleImage(product.slug);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    image: [`${site.url}${productImage(product.slug)}`],
    category,
    brand: { "@type": "Brand", name: "Marleny Joyería" },
  };

  const infoRow = "flex gap-4 py-4";

  return (
    <div className="mx-auto w-full max-w-[120rem] px-4 pb-24 pt-8 md:px-8 md:pb-32 md:pt-12 xl:px-12">
      <nav aria-label={t("product.breadcrumb")} className="text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-gold">{t("nav.home")}</Link></li>
          <li aria-hidden="true">·</li>
          <li><Link href="/tienda" className="hover:text-gold">{t("nav.shop")}</Link></li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href={`/tienda?categoria=${product.category}`} className="hover:text-gold">
              {category}
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li aria-current="page" className="text-cream/80">{name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14 lg:gap-20">
        <ProductGallery
          images={[
            { src: productImage(product.slug), alt: t("product.imageAlt", { name }) },
            ...(worn ? [{ src: worn, alt: t("product.lifestyleAlt", { name }) }] : []),
          ]}
        />

        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-[0.7rem] uppercase tracking-[0.26em] text-muted">{category}</p>
          <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.02] text-cream">{name}</h1>
          <p className="mt-4 font-serif text-2xl text-cream">{price}</p>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{t("product.text")}</p>

          <div className="mt-8 grid gap-3 sm:max-w-md">
            <AddToBag slug={product.slug} />
            <a
              href={whatsappUrl(t("whatsapp.product", { name, price }))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("product.orderAria", { name })}
              className="inline-flex h-14 items-center justify-center gap-3 border border-cream/40 px-6 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
            >
              <WhatsAppIcon className="size-4" />
              {t("product.order")}
            </a>
            <Link
              href={`/tienda?categoria=${product.category}`}
              className="inline-flex h-14 items-center justify-center gap-3 border border-cream/40 px-6 text-xs uppercase tracking-[0.24em] text-cream transition-colors hover:border-cream hover:text-gold"
            >
              {t("product.more", { category: t(`categories.${product.category}Plural`) })}
              <ArrowRight className="w-6" />
            </Link>
          </div>

          <div className="mt-10 max-w-md border-t border-line">
            <p className="pt-6 text-xs uppercase tracking-[0.24em] text-cream">{t("product.storeTitle")}</p>
            <ul className="divide-y divide-line text-sm text-cream/85">
              <li className={infoRow}>
                <StoreIcon className="size-6 shrink-0 text-cream" />
                <span>
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    {t("visit.address")}
                  </a>
                  <span className="mt-0.5 block text-muted">
                    {t("visit.hours")} · {t("visit.hoursTime")}
                  </span>
                </span>
              </li>
              <li className={infoRow}>
                <WalletIcon className="size-6 shrink-0 text-cream" />
                <span>{t("visit.payment")}</span>
              </li>
              <li className={infoRow}>
                <ChatIcon className="size-6 shrink-0 text-cream" />
                <a href={`tel:${site.phoneE164}`} className="hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 md:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-serif text-4xl text-cream md:text-5xl">{t("product.related")}</h2>
            <Link
              href="/tienda"
              className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-cream hover:text-muted"
            >
              {t("product.back")}
              <ArrowRight className="w-7" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-4 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ShopTile product={p} headingLevel="h3" sizes="(min-width: 1024px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
