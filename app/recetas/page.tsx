import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ClockIcon } from "@/components/icons";
import { RECIPES } from "@/lib/recipes";

export const metadata: Metadata = {
  title: "Recetas de pescados y mariscos",
  description:
    "Recetario premium de Vitto Mare: paso a paso, tiempos, dificultad y maridajes para cocinar pescados y mariscos como en un restaurante.",
};

export default function RecetasPage() {
  const [first, ...rest] = RECIPES;

  return (
    <>
      <section className="bg-petrol-deep pb-16 pt-32 text-white md:pb-20 md:pt-44">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="kicker text-aqua">Recetario</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            Cocinar bien el mar es más fácil de lo que parece.
          </h1>
          <p className="mt-5 max-w-xl text-base font-light text-white/70">
            Recetas probadas por nuestro equipo, con tiempos reales, técnica explicada
            y el producto exacto para cada plato.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        {/* Receta destacada */}
        <Reveal>
          <Link
            href={`/recetas/${first.slug}`}
            className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_0_rgba(11,18,21,0.06)] ring-1 ring-ink/5 md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px]">
              <Image
                src={first.image}
                alt={first.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-14">
              <p className="kicker text-ocean">Receta destacada</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">{first.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-ink/60">{first.intro}</p>
              <div className="mt-6 flex items-center gap-4 text-sm text-ink/50">
                <span className="inline-flex items-center gap-1.5"><ClockIcon /> {first.time}</span>
                <span>·</span>
                <span>{first.difficulty}</span>
                <span>·</span>
                <span>{first.servings}</span>
              </div>
              <span className="mt-8 inline-flex w-fit rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white transition-colors group-hover:bg-ocean">
                Ver receta completa
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((recipe, i) => (
            <Reveal key={recipe.slug} delay={i * 0.08}>
              <Link href={`/recetas/${recipe.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-petrol backdrop-blur">
                    {recipe.difficulty}
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs text-ink/50">
                  <span className="inline-flex items-center gap-1.5"><ClockIcon /> {recipe.time}</span>
                  <span>·</span>
                  <span>{recipe.servings}</span>
                </div>
                <h3 className="display mt-2 text-2xl transition-colors group-hover:text-petrol">{recipe.title}</h3>
                <p className="mt-2 line-clamp-2 max-w-lg text-sm text-ink/55">{recipe.intro}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
