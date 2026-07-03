"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./cart-context";
import { getProduct } from "@/lib/products";
import { formatPrice, waLink } from "@/lib/site";
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "./icons";

export function CartDrawer() {
  const { items, subtotal, isOpen, close, setQty, remove, clear } = useCart();

  const orderLines = items
    .map((item) => {
      const p = getProduct(item.slug);
      return p ? `• ${item.qty} × ${p.name} (${formatPrice(p.price)} c/u)` : "";
    })
    .filter(Boolean)
    .join("\n");

  const orderMessage = `Hola Vitto Mare, quiero hacer este pedido:\n\n${orderLines}\n\nSubtotal: ${formatPrice(
    subtotal
  )}\n\n¿Me confirman disponibilidad y entrega?`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            aria-label="Cerrar carrito"
            className="fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            role="dialog"
            aria-label="Carrito de compras"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="display text-xl">Tu pedido</h2>
              <button
                onClick={close}
                className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
                aria-label="Cerrar"
              >
                <CloseIcon />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="display text-2xl text-ink/80">El mar está esperando.</p>
                <p className="text-sm text-ink/50">
                  Todavía no agregaste productos. Explorá el catálogo y armá tu pedido.
                </p>
                <button
                  onClick={close}
                  className="mt-2 rounded-full bg-petrol px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
                >
                  Ver catálogo
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-ink/5 overflow-y-auto px-6">
                  {items.map((item) => {
                    const p = getProduct(item.slug);
                    if (!p) return null;
                    return (
                      <li key={item.slug} className="flex gap-4 py-5">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                          <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold leading-tight">{p.shortName}</p>
                              <p className="mt-0.5 text-xs text-ink/50">{p.unit}</p>
                            </div>
                            <button
                              onClick={() => remove(item.slug)}
                              className="text-xs text-ink/40 underline-offset-2 hover:underline"
                            >
                              Quitar
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full border border-ink/15">
                              <button
                                onClick={() => setQty(item.slug, item.qty - 1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
                                aria-label={`Restar ${p.shortName}`}
                              >
                                <MinusIcon className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-medium tabular-nums">{item.qty}</span>
                              <button
                                onClick={() => setQty(item.slug, item.qty + 1)}
                                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-ink/5"
                                aria-label={`Sumar ${p.shortName}`}
                              >
                                <PlusIcon className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="text-sm font-semibold tabular-nums">
                              {formatPrice(p.price * item.qty)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-ink/10 bg-mist/60 px-6 py-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-ink/60">Subtotal</p>
                    <p className="display text-xl tabular-nums">{formatPrice(subtotal)}</p>
                  </div>
                  <p className="mt-1 text-xs text-ink/45">
                    Coordinamos entrega y pago por WhatsApp: MercadoPago, transferencia o tarjeta.
                  </p>
                  <a
                    href={waLink(orderMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-petrol py-4 text-sm font-semibold text-white transition-all hover:bg-ocean"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Finalizar pedido por WhatsApp
                  </a>
                  <button
                    onClick={clear}
                    className="mt-3 w-full text-center text-xs text-ink/40 underline-offset-2 hover:underline"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
