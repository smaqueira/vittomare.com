import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ChatWidget } from "@/components/chat-widget";
import { getCatalog } from "@/lib/bluemarket";
import { PHOTOS, SITE } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Pescados y mariscos premium`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "pescados premium",
    "mariscos",
    "langostinos patagónicos",
    "salmón",
    "calidad sashimi",
    "delivery de pescado",
    "pescadería premium argentina",
  ],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Del mar a tu mesa`,
    description: SITE.description,
    images: [
      {
        url: "https://vittomare.com/logo.png",
        width: 1000,
        height: 1000,
        alt: "Vitto Mare — Pescados y Mariscos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Del mar a tu mesa`,
    description: SITE.description,
    images: ["https://vittomare.com/logo.png"],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo-vitto-mare.png`,
  description: SITE.description,
  email: SITE.email,
  sameAs: [SITE.instagram],
  areaServed: "AR",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { products } = await getCatalog();
  const chatProducts = products.map((p) => ({
    name: p.name,
    description: p.description,
    price: p.price,
    unit: p.unit,
    category: p.category,
  }));
  return (
    <html lang="es-AR" className={`${montserrat.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
          <ChatWidget products={chatProducts} />
        </CartProvider>
      </body>
    </html>
  );
}
