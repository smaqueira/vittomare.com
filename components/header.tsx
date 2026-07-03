"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./cart-context";
import { BagIcon, CloseIcon } from "./icons";

const NAV = [
  { href: "/productos", label: "Productos" },
  { href: "/recetas", label: "Recetas" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/envios", label: "Envíos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, open } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-500 ${
        scrolled
          ? "bg-petrol-deep/85 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.08)]"
          : "bg-gradient-to-b from-ink/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Vitto Mare, inicio">
          <Image
            src="/logo-vitto-mare.png"
            alt=""
            width={44}
            height={44}
            priority
            className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[8deg] md:h-11 md:w-11"
          />
          <span className="flex flex-col leading-none">
            <span className="display text-base tracking-[0.12em] sm:text-lg sm:tracking-[0.14em] md:text-xl">
              VITTO <span className="text-aqua transition-colors group-hover:text-white">MARE</span>
            </span>
            <span className="mt-1 whitespace-nowrap text-[0.42rem] font-medium uppercase tracking-[0.24em] text-white/60 sm:text-[0.5rem] sm:tracking-[0.36em] md:tracking-[0.42em]">
              Pescados · Mariscos
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`link-underline text-[0.8rem] font-medium uppercase tracking-[0.18em] transition-colors ${
                pathname.startsWith(item.href) ? "text-aqua" : "text-white/85 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            onClick={open}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            aria-label={`Abrir carrito, ${count} productos`}
          >
            <BagIcon />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-aqua px-1 text-[0.65rem] font-bold text-petrol-deep">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-white/10 md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <CloseIcon />
            ) : (
              <>
                <span className="h-px w-5 bg-white" />
                <span className="h-px w-5 bg-white" />
              </>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-petrol-deep/95 backdrop-blur-xl md:hidden"
            aria-label="Menú móvil"
          >
            <div className="flex flex-col px-6 py-4">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-white/5 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white/90"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
