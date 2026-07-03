/**
 * Configuración central de Vitto Mare.
 * EDITAR: número de WhatsApp real (formato internacional, sin "+" ni espacios),
 * dominio definitivo y redes antes de publicar.
 */
export const SITE = {
  name: "Vitto Mare",
  tagline: "Frescura del mar, todos los días",
  description:
    "Pescados y mariscos premium seleccionados a diario. Cadena de frío garantizada, calidad de restaurante y entrega en el día. Pedí por la web o por WhatsApp.",
  url: "https://vittomare.com", // dominio registrado ✓
  whatsapp: "5491100000000", // EDITAR: número real de WhatsApp Business
  email: "hola@vittomare.com",
  instagram: "https://instagram.com/vittomare",
  locale: "es_AR",
};

/** Link de WhatsApp con mensaje precargado. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Precio en pesos argentinos, sin decimales: $ 28.900 */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

/** URL de imagen de Unsplash con ancho pedido. */
export function img(id: string, w = 1600): string {
  return `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;
}

/** Fotografía editorial del sitio (hero, storytelling, secciones). */
export const PHOTOS = {
  heroOcean: img("1518837695005-2083093ee35b", 2200),
  seafoodIce: img("1615141982883-c7ad0e69fd62", 1600),
  fisherman: img("1574781330855-d0db8cc6a79c", 1400),
  oceanAerial: img("1505142468610-359e7d316be0", 1600),
  oceanSunset: img("1439405326854-014607f694d7", 1800),
  waveGolden: img("1500375592092-40eb2168fd21", 1800),
  fineDining: img("1414235077428-338989a2e8c0", 2000),
  salmonWine: img("1467003909585-2f8a72700288", 1400),
  chefCopper: img("1577219491135-ce391730fb2c", 1400),
  chefPlating: img("1572715376701-98568319fd0b", 1400),
};
