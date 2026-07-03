import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { ClockIcon, WhatsAppIcon } from "@/components/icons";
import { getRecipe, RECIPES } from "@/lib/recipes";
import { getProduct } from "@/lib/products";
import { getCatalog } from "@/lib/bluemarket";
import { SITE, waLink } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return RECIPES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return {
    title: recipe.title,
    description: recipe.intro,
    openGraph: {
      title: `${recipe.title} — Recetario ${SITE.name}`,
      description: recipe.intro,
      images: [{ url: recipe.image, alt: recipe.title }],
    },
  };
}

export default async function RecetaPage({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  const { products: catalog } = await getCatalog();
  const products = recipe.products
    .map((s) => catalog.find((p) => p.slug === s) ?? getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.intro,
    image: recipe.image,
    recipeYield: recipe.servings,
    totalTime: recipe.time,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step,
    })),
    author: { "@type": "Organization", name: SITE.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero de la receta */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-petrol-deep text-white">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-40 md:px-8">
          <nav className="mb-4 text-xs text-white/60" aria-label="Miga de pan">
            <Link href="/recetas" className="transition-colors hover:text-white">Recetario</Link>
            <span className="mx-2">/</span>
            <span className="text-white/85">{recipe.title}</span>
          </nav>
          <h1 className="display max-w-3xl text-4xl md:text-6xl">{recipe.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {[
              recipe.time,
              `Dificultad: ${recipe.difficulty}`,
              recipe.servings,
            ].map((chip) => (
              <span key={chip} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur">
                {chip === recipe.time && <ClockIcon className="h-3.5 w-3.5" />}
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          {/* Ingredientes */}
          <Reveal>
            <aside className="rounded-3xl bg-mist p-8 lg:sticky lg:top-28">
              <h2 className="display text-2xl">Ingredientes</h2>
              <p className="mt-1 text-xs text-ink/45">{recipe.servings}</p>
              <ul className="mt-6 space-y-3.5">
                {recipe.ingredients.map((ing) => (
                  <li key={ing} className="flex gap-3 text-sm text-ink/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean" />
                    {ing}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-ink/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/45">Maridaje</p>
                <p className="mt-2 text-sm text-ink/70">{recipe.pairing}</p>
              </div>
              <a
                href={waLink(`Hola Vitto Mare, quiero los productos para la receta "${recipe.title}".`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-petrol py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ocean"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Pedir los ingredientes
              </a>
            </aside>
          </Reveal>

          {/* Paso a paso */}
          <div>
            <Reveal>
              <p className="max-w-xl text-lg font-light leading-relaxed text-ink/65">{recipe.intro}</p>
            </Reveal>
            <ol className="mt-12 space-y-10">
              {recipe.steps.map((step, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.2)}>
                  <li className="flex gap-6">
                    <span className="display shrink-0 text-4xl text-aqua md:text-5xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="pt-2 leading-relaxed text-ink/75 md:text-lg">{step}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {/* Productos para esta receta */}
        {products.length > 0 && (
          <section className="mt-28">
            <Reveal>
              <h2 className="display text-3xl md:text-4xl">Los productos de esta receta</h2>
              <p className="mt-3 max-w-lg text-ink/55">
                Con el producto correcto, la mitad del plato ya está resuelta.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
