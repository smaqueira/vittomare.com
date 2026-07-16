import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { FishIcon, LeafIcon, SnowflakeIcon, TruckIcon, WhatsAppIcon, ClockIcon, ArrowIcon } from "@/components/icons";
import { PRODUCTS } from "@/lib/products";
import { getCatalog } from "@/lib/bluemarket";
import { RECIPES } from "@/lib/recipes";
import { PHOTOS, waLink } from "@/lib/site";

// El catálogo de destacados depende de disponibilidad en vivo de BlueMarket.
export const dynamic = "force-dynamic";

const TRUST = [
  { icon: SnowflakeIcon, title: "Cadena de frío garantizada", text: "Del barco a tu puerta sin cortar el frío, con transporte refrigerado propio." },
  { icon: FishIcon, title: "Selección diaria", text: "Elegimos pieza por pieza cada mañana. Lo que no nos convence, no se vende." },
  { icon: TruckIcon, title: "Entrega en el día", text: "Pedidos antes de las 14 h se entregan el mismo día en zonas de cobertura." },
  { icon: LeafIcon, title: "Origen trazable", text: "Cada producto indica dónde y cómo fue capturado. Sin letra chica." },
];

export default async function Home() {
  const { products } = await getCatalog();
  const destacados = products.filter((p) => p.featured);
  const featured = [...destacados, ...products.filter((p) => !p.featured)].slice(0, 4);
  const recipes = RECIPES.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Barra de confianza */}
      <section id="contenido" className="scroll-mt-4 border-b border-ink/5 bg-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:py-20">
          {TRUST.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <item.icon className="h-7 w-7 text-ocean" />
              <h2 className="mt-4 font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Productos destacados */}
      {featured.length > 0 && (
        <section id="destacados" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:px-8 md:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="kicker text-ocean">La selección</p>
                <h2 className="display mt-3 text-4xl md:text-6xl">
                  Lo mejor que entró
                  <br />
                  al mercado hoy.
                </h2>
              </div>
              <Link
                href="/productos"
                className="link-underline inline-flex items-center gap-2 pb-1 text-sm font-medium text-petrol"
              >
                Ver todo el catálogo <ArrowIcon />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <Reveal key={product.slug} delay={i * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Editorial: frescura */}
      <section className="bg-petrol-deep text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={PHOTOS.seafoodIce}
                alt="Pescados y mariscos frescos sobre hielo, seleccionados a mano"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.5s] hover:scale-105"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="kicker text-aqua">Frescura sin discurso</p>
              <h2 className="display mt-4 text-4xl md:text-5xl">
                La calidad se ve
                <br />
                antes de probarla.
              </h2>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/70">
                Ojos brillantes, carne firme, olor a mar y nada más. Trabajamos con
                pocos proveedores, elegidos durante años, y rechazamos lo que no está
                a la altura. Por eso nuestro catálogo cambia con el mar, no con la
                planilla de stock.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-10 space-y-5 border-t border-white/10 pt-8">
                {[
                  ["Selección", "Pieza por pieza, cada mañana, en el mercado."],
                  ["Control de calidad", "Doble inspección: al recibir y al empacar."],
                  ["Empaque", "Envasado individual al vacío, etiquetado con origen y fecha."],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-4">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua" />
                    <p className="text-sm text-white/75">
                      <strong className="font-semibold text-white">{title}.</strong> {text}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                href="/nosotros"
                className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium transition-all hover:border-aqua hover:text-aqua"
              >
                Conocé cómo trabajamos <ArrowIcon />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Banda full-bleed */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <Image
          src={PHOTOS.fineDining}
          alt="Plato de autor servido en un restaurante de alta cocina"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <Reveal className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <p className="kicker text-aqua">La experiencia</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">
            Calidad de restaurante.
            <br />
            En tu mesa.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base font-light text-white/80">
            Los mismos cortes que eligen los chefs, con la guía para que te salgan
            como a ellos: tiempos, técnicas y maridajes en cada producto.
          </p>
        </Reveal>
      </section>

      {/* Categorías */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="kicker text-ocean">Explorá por categoría</p>
          <h2 className="display mt-3 text-4xl md:text-5xl">¿Qué cocinamos hoy?</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { href: "/productos?cat=pescados", label: "Pescados", desc: "Salmón, merluza negra y el blanco del día", image: PRODUCTS[1].image },
            { href: "/productos?cat=mariscos", label: "Mariscos", desc: "Langostinos, camarones, cangrejo", image: PRODUCTS[0].image },
            { href: "/productos?cat=sushi", label: "Sushi & Sashimi", desc: "Cortes aptos para consumo crudo", image: PRODUCTS[2].image },
          ].map((cat, i) => (
            <Reveal key={cat.href} delay={i * 0.1}>
              <Link href={cat.href} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <h3 className="display text-2xl">{cat.label}</h3>
                  <p className="mt-1 text-sm text-white/70">{cat.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-aqua opacity-0 transition-all duration-500 group-hover:opacity-100">
                    Ver productos <ArrowIcon />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recetas */}
      <section className="bg-sand/50">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="kicker text-ocean">Recetario Vitto</p>
                <h2 className="display mt-3 text-4xl md:text-5xl">
                  Cociná como en
                  <br />
                  tu restaurante favorito.
                </h2>
              </div>
              <Link href="/recetas" className="link-underline inline-flex items-center gap-2 pb-1 text-sm font-medium text-petrol">
                Todas las recetas <ArrowIcon />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {recipes.map((recipe, i) => (
              <Reveal key={recipe.slug} delay={i * 0.1}>
                <Link href={`/recetas/${recipe.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                    <Image
                      src={recipe.image}
                      alt={recipe.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-4 text-xs text-ink/50">
                    <span className="inline-flex items-center gap-1.5"><ClockIcon /> {recipe.time}</span>
                    <span>·</span>
                    <span>{recipe.difficulty}</span>
                  </div>
                  <h3 className="display mt-2 text-xl transition-colors group-hover:text-petrol">
                    {recipe.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona la entrega */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <div className="grid items-start gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="kicker text-ocean">Entrega refrigerada</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">
              El frío nunca
              <br />
              se corta.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/60">
              Cada pedido viaja en conservadoras con temperatura controlada. Te avisamos
              cuándo sale y cuándo llega, y coordinamos el horario con vos por WhatsApp.
            </p>
            <Link
              href="/envios"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ocean"
            >
              Ver zonas y tiempos de entrega <ArrowIcon />
            </Link>
          </Reveal>
          <div className="space-y-2">
            {[
              ["01", "Pedís", "Por la web o por WhatsApp, como te quede más cómodo."],
              ["02", "Preparamos", "Seleccionamos y empacamos tu pedido al vacío, en frío."],
              ["03", "Recibís", "Entrega refrigerada en tu puerta, en el horario acordado."],
            ].map(([num, title, text], i) => (
              <Reveal key={num} delay={i * 0.1}>
                <div className="flex gap-6 rounded-3xl border border-ink/10 bg-white p-7 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(14,58,71,0.08)]">
                  <span className="display text-3xl text-aqua">{num}</span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1.5 text-sm text-ink/55">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden">
        <Image
          src={PHOTOS.waveGolden}
          alt="Ola rompiendo con luz dorada del atardecer"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-petrol-deep/70" />
        <Reveal className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center text-white md:py-40">
          <h2 className="display text-4xl md:text-6xl">¿Cocinamos esta noche?</h2>
          <p className="mx-auto mt-5 max-w-md text-base font-light text-white/80">
            Escribinos y te ayudamos a elegir el corte, la cantidad y la receta.
            Atención personalizada, de verdad.
          </p>
          <a
            href={waLink("Hola Vitto Mare, quiero armar un pedido. ¿Me ayudan a elegir?")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-cream px-9 py-4 text-sm font-semibold text-petrol-deep transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Hablar con Vitto Mare
          </a>
        </Reveal>
      </section>
    </>
  );
}
