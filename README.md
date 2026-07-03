# Vitto Mare — Sitio web premium

E-commerce editorial de pescados y mariscos premium. Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + Framer Motion. Stack 100 % free tier, listo para deploy en Vercel.

## Correr en local

```bash
npm install
npm run dev
```

## Antes de publicar (checklist)

1. **WhatsApp**: en `lib/site.ts` reemplazar `whatsapp: "5491100000000"` por el número real de WhatsApp Business (formato internacional, sin `+`).
2. **Dominio**: actualizar `url` en `lib/site.ts` con el dominio definitivo (afecta SEO, sitemap y Open Graph).
3. **Precios y productos**: editar `lib/products.ts` (precios en ARS, stock, badges). Cada producto es un objeto autocontenido.
4. **Recetas**: editar `lib/recipes.ts`.
5. **Zonas de envío**: editar `ZONES` en `app/envios/page.tsx` con la cobertura real.
6. **Fotografía**: las imágenes actuales son de Unsplash (licencia libre, hotlink permitido). Para la versión final, reemplazar por fotografía propia de producto — basta con cambiar la URL `image` de cada producto/receta, o subirlas a `/public` o Cloudinary.
7. **Analytics**: agregar GA4 / Pixel Meta con `@next/third-parties` cuando haya cuentas creadas.

## Arquitectura

- `lib/site.ts` — configuración central (marca, WhatsApp, helper de precios, fotos editoriales).
- `lib/products.ts` — catálogo completo: precio, origen, tipo de pesca, cocción, conservación, maridaje, nutrición y recetas relacionadas.
- `lib/recipes.ts` — recetario con paso a paso, tiempos y dificultad.
- `components/` — carrito (Context + localStorage), header sticky, drawer, cards, animaciones de reveal.
- El checkout envía el pedido armado por **WhatsApp** (sin backend, sin costo). MercadoPago se integra en una fase 2 si hace falta pago online directo.

## SEO incluido

Metadata + Open Graph + Twitter Cards por página, JSON-LD (OnlineStore, Product, Recipe), `sitemap.xml` y `robots.txt` generados, URLs limpias, `next/image` con AVIF/WebP.
