import type { Metadata } from "next";
import { Suspense } from "react";
import { getCatalog } from "@/lib/bluemarket";
import { Catalog } from "./catalog";

// La disponibilidad de stock cambia en vivo desde BlueMarket: esta página
// se renderiza en cada visita, nunca desde un HTML estático que pueda
// sobrevivir viejo a un redeploy.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catálogo de pescados y mariscos premium",
  description:
    "Langostinos patagónicos, salmón premium, merluza negra, cortes calidad sashimi y selecciones del día. Cadena de frío garantizada y entrega refrigerada.",
};

export default async function ProductosPage() {
  const { products } = await getCatalog();
  return (
    <>
      <section className="bg-petrol-deep pb-16 pt-32 text-white md:pb-20 md:pt-44">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="kicker text-aqua">Catálogo</p>
          <h1 className="display mt-4 max-w-3xl text-4xl md:text-6xl">
            El mercado del día, seleccionado pieza por pieza.
          </h1>
          <p className="mt-5 max-w-xl text-base font-light text-white/70">
            Todo lo que ves acá pasó nuestro control de calidad esta mañana. Origen,
            tipo de pesca y recomendaciones de cocina en cada producto.
          </p>
        </div>
      </section>
      <Suspense>
        <Catalog products={products} />
      </Suspense>
    </>
  );
}
