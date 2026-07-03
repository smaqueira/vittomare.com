import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SnowflakeIcon, TruckIcon, ClockIcon, WhatsAppIcon } from "@/components/icons";
import { PHOTOS, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Envíos y cobertura — Entrega refrigerada",
  description:
    "Zonas de cobertura, tiempos de entrega y cómo cuidamos la cadena de frío. Pedidos antes de las 14 h se entregan el mismo día.",
};

// EDITAR: zonas y tiempos reales de Vitto Mare
const ZONES = [
  { zone: "Zona centro", time: "Mismo día", note: "Pedidos antes de las 14 h" },
  { zone: "Zona norte", time: "Mismo día / 24 h", note: "Según franja horaria" },
  { zone: "Zona sur", time: "24 h", note: "Entregas de mañana" },
  { zone: "Alrededores", time: "24–48 h", note: "Consultar por WhatsApp" },
];

const FAQ = [
  {
    q: "¿Cómo mantienen el frío durante el envío?",
    a: "Cada pedido viaja en conservadoras con gel refrigerante y control de temperatura. Los productos congelados llegan congelados; los frescos, entre 0 y 4 °C.",
  },
  {
    q: "¿Qué pasa si no estoy en casa?",
    a: "Coordinamos el horario con vos por WhatsApp antes de salir. Si surge un imprevisto, reprogramamos sin costo dentro del mismo día.",
  },
  {
    q: "¿Cómo pago?",
    a: "MercadoPago, transferencia bancaria o tarjeta. Te enviamos el link de pago por WhatsApp al confirmar el pedido.",
  },
  {
    q: "¿Puedo retirar mi pedido?",
    a: "Sí, con retiro coordinado: lo dejamos empacado en frío a la hora que pases. Consultanos disponibilidad por WhatsApp.",
  },
];

export default function EnviosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-petrol-deep pb-16 pt-32 text-white md:pb-24 md:pt-44">
        <Image
          src={PHOTOS.oceanSunset}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8">
          <p className="kicker text-aqua">Envíos</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            Frío garantizado hasta tu puerta.
          </h1>
          <p className="mt-5 max-w-xl text-base font-light text-white/70">
            Entrega refrigerada con horario coordinado. Pedidos confirmados antes de
            las 14 h salen el mismo día en zonas de cobertura.
          </p>
        </div>
      </section>

      {/* Pilares */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-3 md:px-8 md:py-24">
        {[
          { icon: SnowflakeIcon, title: "Cadena de frío", text: "Conservadoras con gel refrigerante y temperatura registrada durante todo el trayecto." },
          { icon: ClockIcon, title: "Horario coordinado", text: "Te escribimos por WhatsApp para acordar la franja de entrega antes de salir." },
          { icon: TruckIcon, title: "Seguimiento", text: "Te avisamos cuando tu pedido sale y cuando está llegando. Sin esperas a ciegas." },
        ].map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <div className="rounded-3xl bg-mist p-8">
              <item.icon className="h-7 w-7 text-ocean" />
              <h2 className="mt-4 font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Zonas */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-8 md:pb-24">
        <Reveal>
          <h2 className="display text-3xl md:text-4xl">Zonas y tiempos</h2>
          <p className="mt-3 max-w-lg text-sm text-ink/55">
            ¿Tu zona no aparece? Escribinos: sumamos cobertura todas las semanas.
          </p>
        </Reveal>
        <div className="mt-10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
          {ZONES.map((z, i) => (
            <Reveal key={z.zone} delay={i * 0.05}>
              <div
                className={`grid grid-cols-[1.2fr_1fr_1.3fr] items-center gap-4 px-6 py-5 md:px-10 ${
                  i > 0 ? "border-t border-ink/5" : ""
                }`}
              >
                <p className="font-semibold">{z.zone}</p>
                <p className="text-sm text-petrol">{z.time}</p>
                <p className="text-sm text-ink/50">{z.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand/50">
        <div className="mx-auto max-w-4xl px-6 py-20 md:px-8 md:py-28">
          <Reveal>
            <h2 className="display text-center text-3xl md:text-4xl">Preguntas frecuentes</h2>
          </Reveal>
          <div className="mt-12 space-y-4">
            {FAQ.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05}>
                <details className="group rounded-3xl border border-ink/10 bg-white px-7 py-5 transition-shadow open:shadow-[0_16px_40px_rgba(14,58,71,0.08)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-xl font-light text-ocean transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-ink/60">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-14 text-center">
              <a
                href={waLink("Hola Vitto Mare, quiero saber si llegan a mi zona.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-petrol px-9 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-ocean"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Consultar mi zona por WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
