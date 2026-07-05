import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ArrowIcon } from "@/components/icons";
import { PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nuestra historia — El mar argentino, elegido con criterio",
  description:
    "Vitto Mare nació para acercar pescados y mariscos premium del mar argentino a cada mesa, con la misma exigencia de los mejores cocineros: selección, control de calidad, empaque y entrega cuidados en cada paso.",
};

const PROCESS = [
  {
    num: "01",
    title: "Selección",
    text: "Elegimos cada producto por su origen, temporada y método de procesamiento. No todo lo que ofrece el mar llega a Vitto Mare. Solo aquello que cumple con nuestros estándares.",
  },
  {
    num: "02",
    title: "Control de calidad",
    text: "Cada lote es revisado cuidadosamente: temperatura, textura, presentación, trazabilidad. La excelencia no depende de una sola decisión. Es el resultado de muchas decisiones correctas.",
  },
  {
    num: "03",
    title: "Empaque",
    text: "Protegemos cada producto para conservar sus condiciones originales. La cadena de frío no es un procedimiento. Es un compromiso.",
  },
  {
    num: "04",
    title: "Entrega",
    text: "Nuestro trabajo termina cuando el producto llega a destino tal como fue seleccionado. Porque cuidar el recorrido también forma parte de cuidar el producto.",
  },
];

const COMPROMISO = [
  "Respetar el mar es respetar cada producto.",
  "La confianza se construye con transparencia.",
  "La calidad se demuestra en cada detalle.",
  "Solo ofrecemos lo que elegiríamos para nuestra propia mesa.",
  "Porque el verdadero lujo nunca necesita exagerar.",
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-petrol-deep text-white">
        <Image
          src={PHOTOS.oceanSunset}
          alt="Amanecer sobre el mar argentino, un barco regresando después de una jornada de pesca"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-deep via-petrol-deep/30 to-ink/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-44 md:px-8">
          <p className="kicker text-aqua">Nuestra historia</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            El mar argentino merece otro lugar en la mesa.
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/70">
            Argentina posee uno de los litorales marítimos más extensos y ricos
            del mundo. Sin embargo, encontrar pescados y mariscos que conserven
            su verdadera calidad sigue siendo una excepción. Vitto Mare nació
            para cambiar esa realidad. No vendemos simplemente productos del
            mar: elegimos cada uno con el respeto que merece su origen.
          </p>
        </div>
      </section>

      {/* Una historia que comenzó con una pregunta */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="kicker text-ocean">Una historia que comenzó con una pregunta</p>
            <p className="display mt-4 text-2xl leading-snug text-petrol md:text-3xl">
              ¿Cómo puede ser que un país rodeado por el mar tenga tan poco
              acceso a pescado realmente bien seleccionado?
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-base leading-relaxed text-ink/65">
              <p>
                Esa pregunta nos llevó a recorrer puertos, a conversar con
                pescadores, a visitar plantas procesadoras. A entender cómo
                trabaja la gente que dedica su vida al mar.
              </p>
              <p>
                Descubrimos que la calidad no aparece al final del camino.
                Comienza mucho antes: en la forma de capturar, en el tiempo
                que transcurre hasta su procesamiento, en la cadena de frío,
                en la trazabilidad, en el cuidado con el que cada producto es
                tratado desde el primer instante.
              </p>
              <p>
                Así nació Vitto Mare, con una idea simple: acercar a cada
                hogar argentino productos del mar seleccionados con el mismo
                nivel de exigencia que inspira a los mejores cocineros.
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
              alt="Manos de un pescador sosteniendo una captura sobre hielo"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Lo que aprendimos del mar */}
      <section className="bg-petrol-deep text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={PHOTOS.seafoodIce}
                alt="Cajas con producto recién procesado sobre hielo, con trazabilidad"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="kicker text-aqua">Lo que aprendimos del mar</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">
                El mar recompensa a quienes saben esperar.
              </h2>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/70">
                Y exige respeto en cada paso. Aprendimos que un buen pescado
                no depende únicamente de la especie. Depende de cómo fue
                obtenido, de quién lo capturó, de cómo fue conservado, de
                mantener intacta la cadena de frío, de conocer su origen, de
                poder seguir su recorrido hasta la mesa.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-white/70">
                Por eso trabajamos con productos cuya calidad puede
                demostrarse, no explicarse: pescados premium, mariscos
                premium, langostinos, merluza, salmón y otras especies
                seleccionadas por su excelencia, su procedencia y el cuidado
                recibido durante todo el proceso.
              </p>
              <p className="mt-4 max-w-md text-sm font-medium italic text-aqua">
                Porque el verdadero sabor comienza mucho antes de cocinar.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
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

      {/* Nuestra Filosofía */}
      <section className="bg-sand/50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-8 md:py-32 lg:gap-20">
          <Reveal>
            <p className="kicker text-ocean">Nuestra filosofía</p>
            <h2 className="display mt-4 text-3xl md:text-4xl">
              No buscamos tener el catálogo más grande.
            </h2>
            <div className="mt-6 max-w-md space-y-4 text-base leading-relaxed text-ink/65">
              <p>
                Buscamos ofrecer aquello en lo que realmente confiamos.
                Preferimos seleccionar menos, conocer el origen de cada
                producto, trabajar con quienes comparten nuestros valores y
                mantener el control antes que crecer sin criterio.
              </p>
              <p>
                Creemos que el respeto por el mar también se demuestra
                sabiendo decir que no. Cada pieza que llega a Vitto Mare
                representa el trabajo de muchas personas. Nuestra
                responsabilidad es honrar ese trabajo.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={PHOTOS.chefCopper}
                alt="Chef preparando un plato donde el producto del mar es el protagonista"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Nuestro Compromiso */}
      <section className="relative overflow-hidden">
        <Image
          src={PHOTOS.fineDining}
          alt="Mesa servida con un plato de pescado, luz natural y estética elegante"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center text-white md:py-36">
          <Reveal>
            <p className="kicker text-aqua">Nuestro compromiso</p>
          </Reveal>
          <ul className="mt-8 space-y-5">
            {COMPROMISO.map((frase, i) => (
              <Reveal key={frase} delay={i * 0.08}>
                <li className="display text-2xl leading-snug md:text-3xl">{frase}</li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="bg-petrol-deep text-white">
        <div className="mx-auto max-w-3xl px-6 py-28 text-center md:py-36 md:px-8">
          <Reveal>
            <h2 className="display text-3xl md:text-5xl">
              El mar argentino, elegido con criterio.
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-white/70">
              Creemos que una buena comida comienza mucho antes de la cocina.
              Empieza en el origen, continúa en cada decisión, y termina
              cuando el producto llega a la mesa conservando todo aquello que
              el mar le dio. Ese es el camino que elegimos recorrer, cada
              día, en cada selección, en cada entrega.
            </p>
            <p className="mt-6 text-lg font-medium italic text-aqua">
              Porque Vitto Mare no busca vender pescado. Busca compartir lo
              mejor del mar argentino con el respeto que merece.
            </p>
            <Link
              href="/productos"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-petrol-deep transition-all duration-300 hover:scale-[1.04]"
            >
              Ver el catálogo <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
