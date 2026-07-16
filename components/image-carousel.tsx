"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface ImageCarouselProps {
  images: string[];
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}

const INTERVAL_MS = 2000;

/**
 * Muestra una imagen fija si solo hay una, o rota automáticamente entre
 * varias (ej: foto real + foto publicitaria) con un crossfade suave.
 */
export function ImageCarousel({ images, alt, priority, sizes, className }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!hasMultiple) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [hasMultiple, images.length]);

  if (!hasMultiple) {
    return (
      <Image
        src={images[0]}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={images[index]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <Image
          src={images[index]}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={className}
        />
      </motion.div>
    </AnimatePresence>
  );
}
