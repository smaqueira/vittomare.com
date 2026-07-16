"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PHOTOS } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative flex h-svh min-h-[620px] items-center justify-center overflow-hidden bg-petrol-deep text-white">
      {/* Fondo con movimiento lento tipo video */}
      <div className="absolute inset-0 animate-kenburns will-change-transform">
        <Image
          src={PHOTOS.heroOcean}
          alt="Superficie del océano en calma al atardecer"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-petrol-deep/30 to-ink/70" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="kicker text-aqua"
        >
          Pescados &amp; mariscos premium
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
          className="display mt-6 text-[clamp(3rem,10vw,6.5rem)]"
        >
          Del mar a tu mesa.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65, ease }}
          className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed text-white/80 md:text-lg"
        >
          Pescados y mariscos premium seleccionados para quienes buscan calidad de verdad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/productos"
            className="w-full rounded-full bg-cream px-9 py-4 text-sm font-semibold text-petrol-deep transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:w-auto"
          >
            Comprar ahora
          </Link>
          <Link
            href="/productos"
            className="w-full rounded-full border border-white/35 px-9 py-4 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:border-white hover:bg-white/10 sm:w-auto"
          >
            Ver catálogo
          </Link>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.a
        href="#contenido"
        aria-label="Bajar al contenido"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-float"
      >
        <span className="block h-12 w-7 rounded-full border border-white/40 p-1.5">
          <span className="mx-auto block h-2.5 w-1 rounded-full bg-white/80" />
        </span>
      </motion.a>
    </section>
  );
}
