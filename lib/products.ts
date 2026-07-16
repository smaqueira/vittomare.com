import { img } from "./site";

// Categoría del producto. Para el catálogo local es un slug fijo; para
// BlueMarket es el nombre real que se cargó en el panel (ej: "Cefalópodos").
export type Category = string;

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "pescados", label: "Pescados" },
  { id: "mariscos", label: "Mariscos" },
  { id: "sushi", label: "Sushi & Sashimi" },
  { id: "seleccion", label: "Selecciones" },
];

/** URL-safe id para una categoría (usado en /productos?cat=...). */
export function slugifyCategory(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Nombre a mostrar de una categoría: usa el mapeo local si lo conoce, si no la muestra tal cual. */
export function categoryLabel(category: string): string {
  return CATEGORIES.find((c) => c.id === slugifyCategory(category))?.label ?? category;
}

/** Categorías realmente presentes en un catálogo, en orden de aparición. */
export function deriveCategories(products: Product[]): { id: string; label: string }[] {
  const seen = new Map<string, string>();
  for (const p of products) {
    const id = slugifyCategory(p.category);
    if (!seen.has(id)) seen.set(id, categoryLabel(p.category));
  }
  return [...seen.entries()].map(([id, label]) => ({ id, label }));
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: Category;
  price: number; // ARS — EDITAR según lista vigente
  unit: string; // presentación / peso
  origin: string;
  fishing: string; // tipo de pesca o producción
  description: string;
  highlight: string; // frase corta estilo editorial
  image: string;
  images?: string[]; // si hay más de una (ej: foto publicitaria + foto real), rotan en carrusel
  cookTime: string;
  cookTip: string;
  storage: string;
  pairing: string;
  nutrition: { kcal: number; protein: string; fat: string; omega3: string }; // por 100 g
  recipes: string[]; // slugs de recetas relacionadas
  featured?: boolean;
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "langostinos-patagonicos-xl",
    name: "Langostinos Patagónicos XL",
    shortName: "Langostinos XL",
    category: "mariscos",
    price: 28900,
    unit: "Caja 1 kg · calibre L1",
    origin: "Puerto Rawson, Chubut",
    fishing: "Pesca salvaje de altura, congelado a bordo",
    description:
      "El langostino argentino más buscado del mundo, capturado en aguas frías del Atlántico Sur y congelado a bordo a -30 °C para conservar textura y dulzura intactas. Calibre L1: piezas grandes, firmes y parejas.",
    highlight: "Congelado a bordo. Dulzura intacta.",
    image: img("1559737558-2f5a35f4523b", 1400),
    cookTime: "3–4 min a la plancha o sartén bien caliente",
    cookTip:
      "Descongelar en heladera, secar bien y cocinar poco: el langostino se termina de hacer con el calor residual. Sal marina, oliva y limón alcanzan.",
    storage: "Hasta 12 meses a -18 °C. Una vez descongelado, consumir en 24 h. No recongelar.",
    pairing: "Chardonnay sin madera, Torrontés salteño o un spritz seco.",
    nutrition: { kcal: 99, protein: "21 g", fat: "1,1 g", omega3: "0,5 g" },
    recipes: ["linguine-con-langostinos", "paella-de-mariscos"],
    featured: true,
    badge: "Más vendido",
  },
  {
    slug: "salmon-rosado-premium",
    name: "Filete de Salmón Rosado Premium",
    shortName: "Salmón Rosado",
    category: "pescados",
    price: 32500,
    unit: "Filete 1 kg aprox., sin espinas",
    origin: "Aguas frías de la Patagonia chilena",
    fishing: "Acuicultura certificada, alimentación controlada",
    description:
      "Filete de salmón de color profundo y veteado parejo, cortado a mano y despinado uno a uno. Textura mantecosa que responde igual de bien al grill, al horno o a una cocción a baja temperatura.",
    highlight: "Cortado a mano. Despinado uno a uno.",
    image: img("1559058789-672da06263d8", 1400),
    cookTime: "8–10 min al horno fuerte · 4 min por lado a la plancha",
    cookTip:
      "Cocinarlo con la piel hacia abajo el 80 % del tiempo: piel crocante, centro rosado y jugoso. Retirar a 50 °C de temperatura interna.",
    storage: "Fresco: 48 h en la parte más fría de la heladera. Congelado: 6 meses a -18 °C.",
    pairing: "Pinot Noir patagónico, Chardonnay con paso por madera.",
    nutrition: { kcal: 208, protein: "20 g", fat: "13 g", omega3: "2,3 g" },
    recipes: ["salmon-grillado-con-vegetales", "chirashi-de-salmon"],
    featured: true,
  },
  {
    slug: "salmon-calidad-sashimi",
    name: "Bloque de Salmón Calidad Sashimi",
    shortName: "Salmón Sashimi",
    category: "sushi",
    price: 38900,
    unit: "Bloque 500 g, listo para cortar",
    origin: "Selección premium, lomo central",
    fishing: "Acuicultura certificada, congelado sanitario -35 °C",
    description:
      "Lomo central sin sangre ni tejido conectivo, con congelado sanitario que lo hace apto para consumo crudo. El mismo corte que usan las barras de sushi que respetamos. Para sashimi, nigiri, poke o tartar.",
    highlight: "Apto consumo crudo. Corte de barra de sushi.",
    image: img("1599084993091-1cb5c0721cc6", 1400),
    cookTime: "No requiere cocción · cortar semi-congelado",
    cookTip:
      "Cortarlo cuando todavía está firme del frío, con cuchillo largo y un solo movimiento por lámina. Nunca aserrar.",
    storage: "Consumir dentro de las 24 h de descongelado. Mantener en frío hasta el momento de servir.",
    pairing: "Sake junmai, espumante brut nature o té verde frío.",
    nutrition: { kcal: 208, protein: "20 g", fat: "13 g", omega3: "2,3 g" },
    recipes: ["chirashi-de-salmon"],
    featured: true,
    badge: "Calidad sashimi",
  },
  {
    slug: "merluza-negra-austral",
    name: "Merluza Negra Austral",
    shortName: "Merluza Negra",
    category: "pescados",
    price: 54000,
    unit: "Medallones 800 g aprox.",
    origin: "Aguas profundas de Tierra del Fuego",
    fishing: "Pesca salvaje de profundidad, cupo certificado",
    description:
      "La joya del Atlántico Sur: carne blanca, grasa noble y una textura que se deshace en láminas. Es el pescado que los grandes restaurantes del mundo compran de Argentina. Stock limitado por temporada.",
    highlight: "La joya del Atlántico Sur.",
    image: img("1560717845-968823efbee1", 1400),
    cookTime: "10–12 min al horno · 3–4 min por lado a la plancha",
    cookTip:
      "Sellar fuerte y terminar suave: su grasa natural perdona los errores y premia la paciencia. No necesita más que sal y manteca noisette.",
    storage: "Congelado: 8 meses a -18 °C. Descongelar siempre en heladera, nunca a temperatura ambiente.",
    pairing: "Chardonnay de altura, Champagne blanc de blancs.",
    nutrition: { kcal: 203, protein: "15 g", fat: "15 g", omega3: "1,4 g" },
    recipes: ["salmon-grillado-con-vegetales"],
    featured: true,
    badge: "Stock limitado",
  },
  {
    slug: "camarones-pelados",
    name: "Camarones Pelados y Devenados",
    shortName: "Camarones",
    category: "mariscos",
    price: 19900,
    unit: "Bolsa 500 g, listos para usar",
    origin: "Atlántico Sur",
    fishing: "Pesca salvaje, proceso IQF",
    description:
      "Camarones limpios, pelados y devenados uno a uno, congelados individualmente (IQF) para que uses exactamente la cantidad que necesitás. Del freezer a la sartén en minutos.",
    highlight: "Del freezer a la sartén en minutos.",
    image: img("1565680018434-b513d5e5fd47", 1400),
    cookTime: "2–3 min salteados",
    cookTip:
      "No descongelar bajo agua caliente: pasarlos 10 minutos por agua fría con sal y quedan como frescos.",
    storage: "12 meses a -18 °C. Retirá la porción que uses y devolvé el resto al freezer de inmediato.",
    pairing: "Sauvignon Blanc, vermut blanco con soda.",
    nutrition: { kcal: 85, protein: "20 g", fat: "0,5 g", omega3: "0,3 g" },
    recipes: ["linguine-con-langostinos", "ceviche-clasico"],
  },
  {
    slug: "langostinos-enteros-salvajes",
    name: "Langostinos Enteros Salvajes",
    shortName: "Langostinos Enteros",
    category: "mariscos",
    price: 24900,
    unit: "Caja 1 kg, enteros con cabeza",
    origin: "Golfo San Jorge, Patagonia",
    fishing: "Pesca salvaje de altura",
    description:
      "Enteros y con cabeza, como los sirven en las mejores mesas de España: la cabeza concentra todo el sabor del mar. Para grillar, para arroces o para chuparse los dedos sin culpa.",
    highlight: "La cabeza concentra todo el sabor.",
    image: img("1559742811-822873691df8", 1400),
    cookTime: "2–3 min por lado a la parrilla o plancha",
    cookTip:
      "A la plancha con sal gruesa y nada más. El jugo de la cabeza sobre el arroz es el premio del cocinero.",
    storage: "12 meses a -18 °C. Descongelar en heladera sobre una rejilla para que no tomen agua.",
    pairing: "Albariño, fino de Jerez o Torrontés joven.",
    nutrition: { kcal: 99, protein: "21 g", fat: "1,1 g", omega3: "0,5 g" },
    recipes: ["paella-de-mariscos"],
  },
  {
    slug: "cangrejo-patagonico",
    name: "Cangrejo Patagónico",
    shortName: "Cangrejo",
    category: "mariscos",
    price: 46500,
    unit: "Pieza 700 g aprox., cocido",
    origin: "Canal Beagle, Tierra del Fuego",
    fishing: "Captura artesanal con trampas, temporada regulada",
    description:
      "Capturado con trampas en aguas heladas del fin del mundo y cocido al vapor el mismo día. Carne dulce, fibrosa y delicada: un lujo austral que no necesita presentación.",
    highlight: "Un lujo del fin del mundo.",
    image: img("1553659971-f01207815844", 1400),
    cookTime: "Ya cocido · 5 min al vapor para servir caliente",
    cookTip:
      "Servirlo apenas tibio con manteca clarificada y limón. La carne de las pinzas es la más preciada: paciencia y un buen cascanueces.",
    storage: "Congelado: 6 meses a -18 °C. Descongelado, consumir dentro de las 24 h.",
    pairing: "Champagne, Chablis o un blanco de guarda.",
    nutrition: { kcal: 97, protein: "19 g", fat: "1,5 g", omega3: "0,4 g" },
    recipes: ["ceviche-clasico"],
    badge: "Temporada",
  },
  {
    slug: "mix-paellero-premium",
    name: "Mix Paellero Premium",
    shortName: "Mix Paellero",
    category: "seleccion",
    price: 22500,
    unit: "Bandeja 1 kg",
    origin: "Selección Vitto Mare",
    fishing: "Blend de pesca salvaje y acuicultura certificada",
    description:
      "Nuestra selección para arroces y cazuelas: langostinos, mejillones, calamares y almejas en proporción pensada por cocineros. Sin relleno, sin hielo de más: un kilo rinde un kilo.",
    highlight: "Un kilo que rinde un kilo.",
    image: img("1534080564583-6be75777b70a", 1400),
    cookTime: "8–10 min incorporado al arroz o cazuela",
    cookTip:
      "Incorporar los mariscos en los últimos 10 minutos de cocción del arroz para que no se pasen. El caldo de sus jugos es oro: no lo tires.",
    storage: "10 meses a -18 °C. Puede ir del freezer directo a la cazuela caliente.",
    pairing: "Verdejo, rosado seco de Malbec o una cerveza rubia bien fría.",
    nutrition: { kcal: 95, protein: "18 g", fat: "1,8 g", omega3: "0,6 g" },
    recipes: ["paella-de-mariscos"],
  },
  {
    slug: "seleccion-sushi-del-chef",
    name: "Selección Sushi del Chef",
    shortName: "Sushi del Chef",
    category: "sushi",
    price: 26900,
    unit: "Kit para 30–40 piezas",
    origin: "Cortes seleccionados calidad sashimi",
    fishing: "Congelado sanitario -35 °C, apto consumo crudo",
    description:
      "Todo lo que necesitás para una noche de sushi en serio: salmón sashimi, langostinos, alga nori premium y arroz de grano corto. Con guía de armado paso a paso escrita por nuestro chef.",
    highlight: "Tu barra de sushi, en casa.",
    image: img("1553621042-f6e147245754", 1400),
    cookTime: "Armado: 45 min · arroz: 20 min",
    cookTip:
      "El secreto está en el arroz: lavarlo hasta que el agua salga transparente y condimentarlo tibio, nunca caliente.",
    storage: "Componentes congelados: 6 meses. Descongelar el pescado en heladera 4–6 h antes de armar.",
    pairing: "Sake, té verde o espumante extra brut.",
    nutrition: { kcal: 150, protein: "15 g", fat: "6 g", omega3: "1,5 g" },
    recipes: ["chirashi-de-salmon"],
    featured: true,
  },
  {
    slug: "mariscada-vitto",
    name: "Mariscada Vitto",
    shortName: "Mariscada",
    category: "seleccion",
    price: 68000,
    unit: "Selección 2,5 kg para 4–6 personas",
    origin: "Lo mejor del mercado del día",
    fishing: "Selección diaria de pesca salvaje",
    description:
      "Nuestra mesa de mar completa: langostinos, cangrejo, mejillones, camarones y el pescado blanco del día. La armamos a mano cada mañana con lo mejor que entró al mercado. Ideal para una ocasión que lo merece.",
    highlight: "La mesa de mar completa.",
    image: img("1615141982883-c7ad0e69fd62", 1400),
    cookTime: "Variable por pieza · incluye guía de cocción",
    cookTip:
      "Cada mariscada sale con una guía impresa: qué cocinar primero, qué va crudo y en qué orden servir para que todo llegue a la mesa en su punto.",
    storage: "Consumir dentro de las 48 h. Cada pieza va envasada por separado con su etiqueta.",
    pairing: "Espumante brut, Albariño o un blanco de guarda.",
    nutrition: { kcal: 110, protein: "19 g", fat: "3 g", omega3: "0,9 g" },
    recipes: ["paella-de-mariscos", "ceviche-clasico"],
    badge: "Para compartir",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, count = 3): Product[] {
  return PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  )
    .concat(PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category))
    .slice(0, count);
}
