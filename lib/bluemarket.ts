import { PRODUCTS, type Product } from "./products";
import { PHOTOS } from "./site";

/**
 * Integración con BlueMarket (panel de gestión de la tienda).
 *
 * El sitio lee el catálogo desde el Supabase de BlueMarket cada 5 minutos:
 * los productos disponibles que se cargan en el panel aparecen acá con su
 * precio vigente.
 * - Si el nombre coincide con un producto editorial local, se fusionan:
 *   BlueMarket manda en precio/foto/categoría/unidad, lo editorial (origen,
 *   cocción, maridaje, nutrición, recetas) se conserva.
 * - Si BlueMarket no tiene nada disponible, el catálogo público queda
 *   vacío: nunca se rellena con productos de muestra que en realidad no
 *   están a la venta.
 */

const BM_URL = process.env.BLUEMARKET_SUPABASE_URL;
const BM_KEY = process.env.BLUEMARKET_SUPABASE_ANON_KEY;
const BM_SLUG = process.env.BLUEMARKET_TIENDA_SLUG ?? "vitto-mare";
const REVALIDATE = 60; // segundos — la disponibilidad de stock debe sentirse casi al instante

interface BMProducto {
  id: string;
  nombre: string;
  descripcion: string | null;
  precio: number;
  unidad: string | null;
  categoria: string | null;
  foto_url: string | null;
  foto_real_url: string | null;
  destacado: boolean | null;
}

export interface Catalog {
  products: Product[];
  source: "bluemarket" | "empty";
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

/** La foto real del producto manda; la publicitaria/genérica es el respaldo. */
function bmImage(bm: BMProducto): string | undefined {
  return bm.foto_real_url?.trim() || bm.foto_url?.trim() || undefined;
}

/** Las fotos cargadas (real + publicitaria), sin duplicados, para el carrusel. */
function bmImages(bm: BMProducto): string[] {
  const urls = [bm.foto_real_url?.trim(), bm.foto_url?.trim()].filter((u): u is string => Boolean(u));
  return [...new Set(urls)];
}

function mergeWithLocal(bm: BMProducto): Product {
  const key = normalize(bm.nombre);
  const local = PRODUCTS.find(
    (p) =>
      normalize(p.name) === key ||
      normalize(p.shortName) === key ||
      normalize(p.slug) === key
  );
  const fotos = bmImages(bm);

  if (local) {
    return {
      ...local,
      category: bm.categoria?.trim() || local.category,
      price: bm.precio,
      unit: bm.unidad?.trim() || local.unit,
      image: bmImage(bm) || local.image,
      images: fotos.length > 0 ? fotos : local.images,
      featured: bm.destacado ?? local.featured,
      badge: bm.destacado ? local.badge ?? "Destacado" : local.badge,
      description: bm.descripcion?.trim() || local.description,
    };
  }

  return {
    slug: slugify(bm.nombre),
    name: bm.nombre,
    shortName: bm.nombre,
    category: bm.categoria?.trim() || "Selecciones",
    price: bm.precio,
    unit: bm.unidad?.trim() || "Por unidad",
    origin: "Selección Vitto Mare del día",
    fishing: "Consultanos por WhatsApp el origen de esta partida",
    description:
      bm.descripcion?.trim() ||
      "Producto recién ingresado al mercado, seleccionado con el mismo estándar de siempre: frescura verificada y cadena de frío garantizada.",
    highlight: "Recién llegado del mercado.",
    image: bmImage(bm) || PHOTOS.seafoodIce,
    images: fotos.length > 0 ? fotos : undefined,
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

/**
 * Catálogo unificado: solo productos reales, disponibles, cargados en
 * BlueMarket. Si la tienda no existe o no tiene nada disponible, el
 * catálogo queda vacío — nunca se rellena con el catálogo de muestra,
 * para no mostrarle a un visitante productos que en realidad no existen.
 */
export async function getCatalog(): Promise<Catalog> {
  const tiendas = await bmFetch<{ id: string }[]>(
    `pescaderias?slug=eq.${BM_SLUG}&activa=eq.true&select=id`
  );
  const tiendaId = tiendas?.[0]?.id;
  if (!tiendaId) return { products: [], source: "empty" };

  const productos = await bmFetch<BMProducto[]>(
    `productos?pescaderia_id=eq.${tiendaId}&disponible=eq.true&select=id,nombre,descripcion,precio,unidad,categoria,foto_url,foto_real_url,destacado&order=destacado.desc,nombre.asc`
  );
  if (!productos || productos.length === 0) {
    return { products: [], source: "empty" };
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
