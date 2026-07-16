"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { WhatsAppIcon } from "@/components/icons";
import { deriveCategories, slugifyCategory, type Product } from "@/lib/products";
import { waLink } from "@/lib/site";

type Filter = string;

export function Catalog({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const categories = useMemo(() => deriveCategories(products), [products]);
  const initial = params.get("cat") || "todos";
  const [filter, setFilter] = useState<Filter>(
    categories.some((c) => c.id === initial) ? initial : "todos"
  );
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = filter === "todos" || slugifyCategory(p.category) === filter;
      const matchesQuery =
        q === "" ||
        [p.name, p.origin, p.description, p.fishing].some((field) =>
          field.toLowerCase().includes(q)
        );
      return matchesCategory && matchesQuery;
    });
  }, [products, filter, query]);

  if (products.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-md text-center">
          <p className="display text-2xl text-ink/70 md:text-3xl">
            Estamos actualizando el stock.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/50">
            En este momento no tenemos productos cargados en el catálogo.
            Escribinos por WhatsApp y te contamos qué llegó hoy del mercado.
          </p>
          <a
            href={waLink("Hola Vitto Mare, quiero saber qué productos tienen disponibles hoy.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-petrol px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ocean"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Consultar disponibilidad
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 md:px-8 md:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {([{ id: "todos" as const, label: "Todos" }, ...categories]).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === cat.id
                  ? "bg-petrol text-white shadow-[0_8px_24px_rgba(14,58,71,0.25)]"
                  : "bg-mist text-ink/60 hover:bg-sand hover:text-ink"
              }`}
              aria-pressed={filter === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar salmón, langostinos, origen…"
          aria-label="Buscar productos"
          className="w-full rounded-full border border-ink/15 bg-white px-6 py-3 text-sm outline-none transition-all placeholder:text-ink/35 focus:border-ocean focus:ring-2 focus:ring-aqua/40 md:w-80"
        />
      </div>

      {visible.length === 0 ? (
        <div className="py-28 text-center">
          <p className="display text-2xl text-ink/70">No encontramos ese producto.</p>
          <p className="mt-2 text-sm text-ink/50">
            Probá con otra búsqueda, o escribinos por WhatsApp: si está en el mercado, te lo conseguimos.
          </p>
        </div>
      ) : (
        <motion.div layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product, i) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={product} priority={i < 3} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
