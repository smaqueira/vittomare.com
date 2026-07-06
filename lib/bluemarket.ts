import { PRODUCTS, type Category, type Product } from "./products";
import { PHOTOS } from "./site";

/**
 * Integración con BlueMarket (panel de gestión de la tienda).
 *
 * El sitio lee el catálogo desde el Supabase de BlueMarket cada 5 minutos:
 * los productos que se cargan en el panel aparecen acá con su precio vigente.
 * - Si el nombre coincide con un producto editorial local, se fusionan:
 *   BlueMarket manda en precio/foto/unidad, lo editorial (origen, cocción,
 *   maridaje, nutrición, recetas) se conserva.
 * - Si BlueMarket está vacío o no responde, el sitio muestra el catálogo
 *   local completo, como hasta ahora. Nunca se rompe ni queda vacío.
 */

const BM_URL = process.env.BLUEMARKET_SUPABASE_URL;
const BM_KEY = process.env.BLUEMARKET_SUPABASE_ANON_KEY;
const BM_SLUG = process.env.BLUEMARKET_TIENDA_SLUG ?? "vitto-mare";
const REVALIDATE = 300; // segundos

interface BMProducto {
  id: string;
  nombre: string;
  descripcion: string | null;
  precio: number;
  unidad: string | null;
  categoria: string | null;
  foto_url: string | null;
  destacado: boolean | null;
}

export interface Catalog {
  products: Product[];
  source: "bluemarket" | "local";
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "");
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapCategoria(categoria: string | null): Category {
  const c = normalize(categoria ?? "");
  if (c.includes("pescado") || c.includes("fresco")) return "pescados";
  if (c.includes("marisco") || c.includes("congelado")) return "mariscos";
  if (c.includes("sushi") || c.includes("sashimi")) return "sushi";
  return "seleccion";
}

async function bmFetch<T>(path: string): Promise<T | null> {
  if (!BM_URL || !BM_KEY) return null;
  try {
    const res = await fetch(`${BM_URL}/rest/v1/${path}`, {
      headers: { apikey: BM_KEY, Authorization: `Bearer ${BM_KEY}` },
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function mergeWithLocal(bm: BMProducto): Product {
  const key = normalize(bm.nombre);
  const local = PRODUCTS.find(
    (p) =>
      normalize(p.name) === key ||
      normalize(p.shortName) === key ||
      normalize(p.slug) === key
  );

  if (local) {
    return {
      ...local,
      price: bm.precio,
      unit: bm.unidad?.trim() || local.unit,
      image: bm.foto_url?.trim() || local.image,
      featured: bm.destacado ?? local.featured,
      badge: bm.destacado ? local.badge ?? "Destacado" : local.badge,
      description: bm.descripcion?.trim() || local.description,
    };
  }

  const category = mapCategoria(bm.categoria);
  return {
    slug: slugify(bm.nombre),
    name: bm.nombre,
    shortName: bm.nombre,
    category,
    price: bm.precio,
    unit: bm.unidad?.trim() || "Por unidad",
    origin: "Selección Vitto Mare del día",
    fishing: "Consultanos por WhatsApp el origen de esta partida",
    description:
      bm.descripcion?.trim() ||
      "Producto recién ingresado al mercado, seleccionado con el mismo estándar de siempre: frescura verificada y cadena de frío garantizada.",
    highlight: "Recién llegado del mercado.",
    image: bm.foto_url?.trim() || PHOTOS.seafoodIce,
    cookTime: "Según corte — te asesoramos por WhatsApp",
    cookTip:
      "Cada partida tiene su punto justo. Escribinos y te decimos cómo sacarle el máximo a esta pieza.",
    storage:
      "Fresco: 48 h en la parte más fría de la heladera. Congelado: hasta 6 meses a -18 °C.",
    pairing: "Blancos frescos o el vino que más te guste: te sugerimos al pedir.",
    nutrition: { kcal: 0, protein: "—", fat: "—", omega3: "—" },
    recipes: [],
    featured: bm.destacado ?? false,
  };
}

/** Catálogo unificado: BlueMarket si tiene productos, catálogo local si no. */
export async function getCatalog(): Promise<Catalog> {
  const tiendas = await bmFetch<{ id: string }[]>(
    `pescaderias?slug=eq.${BM_SLUG}&activa=eq.true&select=id`
  );
  const tiendaId = tiendas?.[0]?.id;
  if (!tiendaId) return { products: PRODUCTS, source: "local" };

  const productos = await bmFetch<BMProducto[]>(
    `productos?pescaderia_id=eq.${tiendaId}&disponible=eq.true&stock=gt.0&select=id,nombre,descripcion,precio,unidad,categoria,foto_url,destacado&order=destacado.desc,nombre.asc`
  );
  if (!productos || productos.length === 0) {
    return { products: PRODUCTS, source: "local" };
  }

  const seen = new Set<string>();
  const products = productos.map(mergeWithLocal).filter((p) => {
    if (seen.has(p.slug)) return false;
    seen.add(p.slug);
    return true;
  });

  return { products, source: "bluemarket" };
}

/** Un producto puntual del catálogo unificado. */
export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  const { products } = await getCatalog();
  return products.find((p) => p.slug === slug) ?? PRODUCTS.find((p) => p.slug === slug);
}
