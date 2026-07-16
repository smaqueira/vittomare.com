import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { AddToCart } from "./add-to-cart";
import { ImageCarousel } from "./image-carousel";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/productos/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-mist"
      >
        <ImageCarousel
          images={product.images ?? [product.image]}
          alt={product.name}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-petrol backdrop-blur">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-4 right-4 translate-y-2 rounded-full bg-cream/90 px-4 py-2 text-xs font-medium text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Ver producto →
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ocean">
          {product.origin}
        </p>
        <Link href={`/productos/${product.slug}`}>
          <h3 className="display mt-1.5 text-xl transition-colors group-hover:text-petrol md:text-[1.35rem]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-ink/50">{product.unit}</p>
        <div className="mt-3 flex items-baseline gap-2">
          {product.price ? (
            <p className="display text-lg tabular-nums">{formatPrice(product.price)}</p>
          ) : (
            <p className="text-sm font-medium text-ocean">Precio a consultar</p>
          )}
        </div>
        <div className="mt-4">
          <AddToCart
            product={{
              slug: product.slug,
              name: product.shortName,
              unit: product.unit,
              price: product.price,
              image: product.image,
            }}
          />
        </div>
      </div>
    </article>
  );
}
