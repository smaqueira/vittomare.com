import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ImageCarousel } from "@/components/image-carousel";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { ArrowIcon, ClockIcon, SnowflakeIcon } from "@/components/icons";
import { PRODUCTS, categoryLabel, slugifyCategory } from "@/lib/products";
import { getCatalog, getCatalogProduct } from "@/lib/bluemarket";
import { RECIPES } from "@/lib/recipes";
import { formatPrice, SITE } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

// El precio y la disponibilidad dependen de BlueMarket en vivo: se
// renderiza en cada visita, nunca desde un HTML estático viejo.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.description.slice(0, 150)}… Origen: ${product.origin}. ${product.unit}.`,
    openGraph: {
      title: `${product.name} — ${SITE.name}`,
      description: product.highlight,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const { products: catalog } = await getCatalog();
  const product = catalog.find((p) => p.slug === slug) ?? PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const catLabel = categoryLabel(product.category);
  const recipes = RECIPES.filter((r) => product.recipes.includes(r.slug));
  const sameCategory = catalog.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = catalog.filter((p) => p.slug !== product.slug && p.category !== product.category);
  const related = [...sameCategory, ...others].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "ARS",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${SITE.url}/productos/${product.slug}`,
    },
  };

  const details: [string, string][] = [
    ["Origen", product.origin],
    ["Pesca / producción", product.fishing],
    ["Presentación", product.unit],
    ["Tiempo de cocción", product.cookTime],
    ["Maridaje", product.pairing],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-8 md:pt-32">
        <nav className="mb-8 text-xs text-ink/45" aria-label="Miga de pan">
          <Link href="/productos" className="transition-colors hover:text-petrol">
            Catálogo
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/productos?cat=${slugifyCategory(product.category)}`} className="transition-colors hover:text-petrol">
            {catLabel}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink/70">{product.shortName}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Imagen protagonista */}
          <Reveal y={16}>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mist lg:sticky lg:top-28">
              <ImageCarousel
                images={product.images ?? [product.image]}
                alt={product.name}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-left transition-transform duration-[1.8s] ease-out group-hover:scale-110"
              />
              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-petrol backdrop-blur">
                  {product.badge}
                </span>
              )}
            </div>
          </Reveal>

          {/* Ficha */}
          <div>
            <Reveal y={16}>
              <p className="kicker text-ocean">{catLabel}</p>
              <h1 className="display mt-3 text-4xl md:text-5xl">{product.name}</h1>
              <p className="mt-3 text-lg font-light italic text-ink/55">{product.highlight}</p>

              <div className="mt-6 flex items-baseline gap-3">
                {product.price ? (
                  <>
                    <p className="display text-3xl tabular-nums">{formatPrice(product.price)}</p>
                    <p className="text-sm text-ink/50">{product.unit}</p>
                  </>
                ) : (
                  <p className="text-lg font-medium text-ocean">Precio variable — consultá por WhatsApp</p>
                )}
              </div>

              <p className="mt-6 max-w-lg leading-relaxed text-ink/70">{product.description}</p>

              <div className="mt-8">
                <AddToCart
                  product={{
                    slug: product.slug,
                    name: product.shortName,
                    unit: product.unit,
                    price: product.price,
                    image: product.image,
                  }}
                  variant="page"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-12 divide-y divide-ink/8 border-y border-ink/8">
                {details.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[140px_1fr] gap-4 py-4 md:grid-cols-[180px_1fr]">
                    <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/45">{label}</dt>
                    <dd className="text-sm text-ink/80">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-mist p-6">
                  <ClockIcon className="h-5 w-5 text-ocean" />
                  <h2 className="mt-3 text-sm font-semibold">Cómo cocinarlo</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{product.cookTip}</p>
                </div>
                <div className="rounded-3xl bg-aqua-light/60 p-6">
                  <SnowflakeIcon className="h-5 w-5 text-ocean" />
                  <h2 className="mt-3 text-sm font-semibold">Cómo conservarlo</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{product.storage}</p>
                </div>
              </div>
            </Reveal>

            {product.nutrition.kcal > 0 && (
            <Reveal delay={0.1}>
              <div className="mt-10 rounded-3xl border border-ink/10 p-6">
                <h2 className="text-sm font-semibold">Información nutricional</h2>
                <p className="mt-0.5 text-xs text-ink/45">Valores promedio cada 100 g</p>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {[
                    [String(product.nutrition.kcal), "kcal"],
                    [product.nutrition.protein, "proteínas"],
                    [product.nutrition.fat, "grasas"],
                    [product.nutrition.omega3, "omega-3"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="display text-xl text-petrol">{value}</p>
                      <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-ink/45">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            )}
          </div>
        </div>

        {/* Recetas con este producto */}
        {recipes.length > 0 && (
          <section className="mt-28">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="display text-3xl md:text-4xl">Recetas con este producto</h2>
                <Link href="/recetas" className="link-underline inline-flex items-center gap-2 pb-1 text-sm font-medium text-petrol">
                  Ver recetario <ArrowIcon />
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {recipes.map((recipe, i) => (
                <Reveal key={recipe.slug} delay={i * 0.08}>
                  <Link href={`/recetas/${recipe.slug}`} className="group grid gap-5 rounded-3xl border border-ink/8 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(14,58,71,0.1)] sm:grid-cols-[180px_1fr] sm:items-center">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-square">
                      <Image src={recipe.image} alt={recipe.title} fill sizes="180px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="px-2 pb-2 sm:p-0">
                      <div className="flex items-center gap-3 text-xs text-ink/50">
                        <span className="inline-flex items-center gap-1.5"><ClockIcon /> {recipe.time}</span>
                        <span>·</span>
                        <span>{recipe.difficulty}</span>
                      </div>
                      <h3 className="display mt-2 text-xl transition-colors group-hover:text-petrol">{recipe.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-ink/55">{recipe.intro}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Relacionados */}
        <section className="mt-28">
          <Reveal>
            <h2 className="display text-3xl md:text-4xl">También te puede gustar</h2>
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
