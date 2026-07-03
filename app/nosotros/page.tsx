import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ArrowIcon } from "@/components/icons";
import { PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nuestra historia — Cómo elegimos, cuidamos y entregamos",
  description:
    "La historia de Vitto Mare: selección diaria en el mercado, cadena de frío sin cortes, empaque al vacío y entrega refrigerada. Así trabajamos.",
};

const PROCESS = [
  {
    num: "01",
    title: "Selección",
    text: "Cada mañana recorremos el mercado y elegimos pieza por pieza: ojos brillantes, agallas rojas, carne firme. Lo que no pasa el examen, no entra.",
  },
  {
    num: "02",
    title: "Control de calidad",
    text: "Doble inspección: al recibir la mercadería y antes de empacar cada pedido. Temperatura, textura y aroma se controlan en ambos puntos.",
  },
  {
    num: "03",
    title: "Empaque",
    text: "Envasado individual al vacío, etiquetado con origen, fecha y lote. El vacío protege la textura y duplica la vida útil en tu freezer.",
  },
  {
    num: "04",
    title: "Entrega",
    text: "Transporte refrigerado con temperatura registrada durante todo el viaje. El frío que empezó en el barco termina en tu heladera.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-petrol-deep text-white">
        <Image
          src={PHOTOS.oceanAerial}
          alt="Vista aérea del océano rompiendo en la costa"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep via-petrol-deep/30 to-ink/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-44 md:px-8">
          <p className="kicker text-aqua">Nuestra historia</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            Obsesionados con el mar desde antes de tener nombre.
          </h1>
        </div>
      </section>

      {/* Historia */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="display text-2xl leading-snug text-petrol md:text-3xl">
              Vitto Mare nació de una frustración simple: en Argentina, país con
              miles de kilómetros de costa, conseguir pescado realmente bueno era
              casi imposible sin conocer a alguien.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-base leading-relaxed text-ink/65">
              <p>
                Nosotros conocíamos a ese alguien. Años de relación con pescadores,
                plantas y frigoríficos de la Patagonia nos enseñaron dónde está la
                diferencia entre un langostino y <em>el</em> langostino: en la captura,
                en el congelado a bordo, en cada eslabón de la cadena de frío.
              </p>
              <p>
                Decidimos que esa calidad —la que se sirve en los restaurantes que
                admiramos— tenía que poder llegar a una mesa de casa. Sin misterio,
                sin letra chica, con el origen escrito en cada etiqueta.
              </p>
              <p>
                Hoy seleccionamos a mano cada pieza que vendemos. Somos chicos a
                propósito: el día que no podamos elegir pieza por pieza, preferimos
                no crecer.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Imagen editorial */}
      <section className="mx-auto max-w-7xl px-6 md:px-8">
        <Reveal>
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem]">
            <Image
              src={PHOTOS.fisherman}
              alt="Pescador sosteniendo un salmón recién capturado en el mar"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-center text-xs text-ink/40">
            La calidad empieza mucho antes que nosotros: empieza en el barco.
          </p>
        </Reveal>
      </section>

      {/* Proceso: cadena de frío */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="kicker text-ocean">Cómo trabajamos</p>
          <h2 className="display mt-3 max-w-2xl text-4xl md:text-5xl">
            Del barco a tu mesa, sin cortar el frío.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-ink/10 bg-white p-8 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(14,58,71,0.08)]">
                <span className="display text-4xl text-aqua">{step.num}</span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/55">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cierre con chef */}
      <section className="bg-petrol-deep text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32 lg:gap-20">
          <Reveal>
            <p className="kicker text-aqua">El estándar</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              Si no se lo serviríamos a un chef, no te lo vendemos a vos.
            </h2>
            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/70">
              Varios de nuestros clientes cocinan profesionalmente. Ese es el listón:
              cada caja que sale tiene que resistir el ojo de alguien que vive de esto.
            </p>
            <Link
              href="/productos"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-petrol-deep transition-all duration-300 hover:scale-[1.04]"
            >
              Ver el catálogo <ArrowIcon />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={PHOTOS.chefCopper}
                alt="Chef emplatando bajo lámparas de cobre en cocina profesional"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
