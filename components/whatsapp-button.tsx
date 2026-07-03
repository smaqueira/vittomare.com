"use client";

import { motion } from "framer-motion";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/** Botón flotante de WhatsApp, siempre visible. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={waLink("Hola Vitto Mare, quiero hacer un pedido.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hacer un pedido por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa59] text-white shadow-[0_8px_30px_rgba(11,18,21,0.35)] md:bottom-8 md:right-8"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1faa59]/40 [animation-duration:2.5s]" />
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
