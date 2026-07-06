"use client";

import { useCart, type CartProduct } from "./cart-context";
import { waLink } from "@/lib/site";
import { BagIcon, WhatsAppIcon } from "./icons";

interface AddToCartProps {
  product: CartProduct;
  variant?: "card" | "page";
}

export function AddToCart({ product, variant = "card" }: AddToCartProps) {
  const { add } = useCart();
  const sinPrecio = !product.price || product.price === 0;

  if (variant === "card") {
    if (sinPrecio) {
      return (
        <a
          href={waLink(`Hola Vitto Mare, quiero consultar precio y disponibilidad de: ${product.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-petrol py-3 text-sm font-medium text-petrol transition-all duration-300 hover:bg-petrol hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Consultar precio
        </a>
      );
    }
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => add(product)}
          className="flex-1 rounded-full bg-petrol py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-ocean"
        >
          Agregar
        </button>
        <a
          href={waLink(`Hola Vitto Mare, quiero consultar por: ${product.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Consultar por ${product.name} por WhatsApp`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-petrol transition-all duration-300 hover:border-petrol hover:bg-petrol hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </div>
    );
  }

  if (sinPrecio) {
    return (
      <a
        href={waLink(`Hola Vitto Mare, quiero consultar precio y disponibilidad de: ${product.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-petrol px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-ocean hover:shadow-[0_12px_32px_rgba(14,58,71,0.35)]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Consultar precio por WhatsApp
      </a>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        onClick={() => add(product)}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-petrol px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-ocean hover:shadow-[0_12px_32px_rgba(14,58,71,0.35)]"
      >
        <BagIcon className="h-4 w-4" />
        Comprar ahora
      </button>
      <a
        href={waLink(`Hola Vitto Mare, quiero pedir: ${product.name}. ¿Tienen disponibilidad?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-8 py-4 text-sm font-semibold text-ink transition-all duration-300 hover:border-petrol hover:text-petrol"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Pedir por WhatsApp
      </a>
    </div>
  );
}
