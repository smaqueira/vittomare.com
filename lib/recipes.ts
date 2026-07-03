import { img } from "./site";

export interface Recipe {
  slug: string;
  title: string;
  intro: string;
  image: string;
  time: string;
  difficulty: "Fácil" | "Media" | "Alta";
  servings: string;
  ingredients: string[];
  steps: string[];
  pairing: string;
  products: string[]; // slugs de productos relacionados
}

export const RECIPES: Recipe[] = [
  {
    slug: "linguine-con-langostinos",
    title: "Linguine con langostinos al ajillo",
    intro:
      "El clásico que nunca falla: langostinos salteados en oliva, ajo y un toque de picante, sobre pasta al dente. Quince minutos entre la sartén y la mesa.",
    image: img("1563379926898-05f4575a45d8", 1600),
    time: "15 min",
    difficulty: "Fácil",
    servings: "2 personas",
    ingredients: [
      "300 g de langostinos patagónicos pelados",
      "250 g de linguine",
      "4 dientes de ajo en láminas",
      "1 ají molido o peperoncino",
      "80 ml de aceite de oliva extra virgen",
      "Perejil fresco picado",
      "Sal marina y pimienta negra",
    ],
    steps: [
      "Herví la pasta en abundante agua salada hasta que esté al dente. Reservá una taza del agua de cocción.",
      "Mientras tanto, calentá el oliva a fuego medio y dorá el ajo con el peperoncino sin que se queme.",
      "Subí el fuego, agregá los langostinos secos y salteá 2 minutos: apenas cambien de color, están.",
      "Sumá la pasta escurrida a la sartén con un chorro del agua de cocción y mové todo 1 minuto para ligar.",
      "Terminá con perejil, pimienta y un hilo de oliva crudo. Serví en el momento.",
    ],
    pairing: "Chardonnay sin madera o un Torrontés bien frío.",
    products: ["langostinos-patagonicos-xl", "camarones-pelados"],
  },
  {
    slug: "paella-de-mariscos",
    title: "Paella de mariscos",
    intro:
      "Arroz meloso, azafrán y lo mejor del mar en una sola sartén. La receta paciente para el domingo que lo merece.",
    image: img("1515443961218-a51367888e4b", 1600),
    time: "60 min",
    difficulty: "Media",
    servings: "4–6 personas",
    ingredients: [
      "1 kg de Mix Paellero Vitto Mare",
      "400 g de arroz bomba o doble carolina",
      "1,2 L de caldo de pescado caliente",
      "1 cebolla y 1 morrón picados finos",
      "2 tomates rallados",
      "Hebras de azafrán y pimentón dulce",
      "Aceite de oliva, sal y limón para servir",
    ],
    steps: [
      "Sofreí la cebolla y el morrón en oliva hasta que estén transparentes. Sumá el tomate y cociná 5 minutos.",
      "Agregá el arroz y el pimentón, y revolvé 2 minutos para nacarar el grano.",
      "Incorporá el caldo caliente con el azafrán. A partir de acá: no revolver más.",
      "A los 10 minutos, acomodá los mariscos sobre el arroz y bajá el fuego a medio.",
      "Cociná 8–10 minutos más hasta que el arroz absorba el caldo. Apagá, tapá con un repasador y dejá reposar 5 minutos.",
      "Serví con limón y el socarrat —esa capa dorada del fondo— repartido con justicia.",
    ],
    pairing: "Verdejo, rosado seco o cerveza rubia helada.",
    products: ["mix-paellero-premium", "langostinos-enteros-salvajes"],
  },
  {
    slug: "ceviche-clasico",
    title: "Ceviche clásico",
    intro:
      "Pescado blanco fresquísimo, leche de tigre y cebolla morada. Frescura absoluta, sin encender el fuego.",
    image: img("1535399831218-d5bd36d1a6b3", 1600),
    time: "30 min",
    difficulty: "Fácil",
    servings: "4 personas",
    ingredients: [
      "500 g de pescado blanco fresco en cubos",
      "Jugo de 8 limas",
      "1 cebolla morada en pluma fina",
      "1 ají picante sin semillas, picado",
      "Cilantro fresco",
      "Batata y choclo cocidos para acompañar",
      "Sal marina y hielo",
    ],
    steps: [
      "Cortá el pescado en cubos de 2 cm con el pescado bien frío. Salá y reservá 5 minutos en heladera.",
      "Mezclá el jugo de lima con el ají y unos cubos de hielo por 2 minutos. Retirá el hielo: esa es la base de la leche de tigre.",
      "Bañá el pescado con la leche de tigre y dejá marinar 5–10 minutos según el punto que te guste.",
      "Sumá la cebolla morada y el cilantro, mezclá suave.",
      "Serví de inmediato, bien frío, con batata y choclo.",
    ],
    pairing: "Sauvignon Blanc, pisco sour o una lager artesanal.",
    products: ["camarones-pelados", "mariscada-vitto"],
  },
  {
    slug: "salmon-grillado-con-vegetales",
    title: "Salmón grillado con vegetales de estación",
    intro:
      "Piel crocante, centro rosado y vegetales apenas asados. La cena de todos los días, elevada.",
    image: img("1560717845-968823efbee1", 1600),
    time: "25 min",
    difficulty: "Fácil",
    servings: "2 personas",
    ingredients: [
      "2 porciones de salmón rosado premium con piel",
      "1 atado de espárragos u otros vegetales de estación",
      "Aceite de oliva extra virgen",
      "1 limón",
      "Sal marina en escamas y pimienta negra",
      "Hierbas frescas: eneldo o ciboulette",
    ],
    steps: [
      "Sacá el salmón de la heladera 15 minutos antes: a temperatura pareja, cocción pareja.",
      "Calentá bien la plancha o sartén. Pincelá el salmón con oliva y salá la piel.",
      "Apoyá el salmón del lado de la piel y cociná 6–7 minutos sin tocarlo, hasta que la piel se despegue sola.",
      "Dalo vuelta 1 minuto, apagá y dejá reposar: el centro debe quedar rosado y brillante.",
      "Grillá los vegetales en la misma sartén 3–4 minutos. Serví con limón, escamas de sal y hierbas.",
    ],
    pairing: "Pinot Noir patagónico o Chardonnay con crianza.",
    products: ["salmon-rosado-premium", "merluza-negra-austral"],
  },
  {
    slug: "chirashi-de-salmon",
    title: "Chirashi de salmón",
    intro:
      "Un bowl de arroz de sushi coronado con láminas de salmón sashimi. La forma más simple —y más elegante— de comer crudo en casa.",
    image: img("1595456982104-14cc660c4d22", 1600),
    time: "40 min",
    difficulty: "Media",
    servings: "2 personas",
    ingredients: [
      "300 g de salmón calidad sashimi",
      "300 g de arroz de sushi cocido y condimentado",
      "2 cdas de vinagre de arroz, 1 de azúcar, pizca de sal (para el arroz)",
      "Palta en láminas",
      "Semillas de sésamo tostado",
      "Salsa de soja, wasabi y jengibre encurtido",
    ],
    steps: [
      "Cociná el arroz y condimentalo tibio con la mezcla de vinagre, azúcar y sal. Dejalo entibiar tapado con paño húmedo.",
      "Con el salmón semi-frío del freezer, cortá láminas de medio centímetro con un solo movimiento de cuchillo.",
      "Armá la base de arroz en dos bowls, sin compactar.",
      "Acomodá las láminas de salmón y la palta en abanico sobre el arroz.",
      "Terminá con sésamo y serví con soja, wasabi y jengibre aparte.",
    ],
    pairing: "Sake junmai frío o té verde.",
    products: ["salmon-calidad-sashimi", "seleccion-sushi-del-chef"],
  },
];

export function getRecipe(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}
