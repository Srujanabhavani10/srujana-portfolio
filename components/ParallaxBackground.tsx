"use client";

import { motion } from "framer-motion";

type Props = {
  dimmed?: boolean;
  loaded?: boolean;
};

/**
 * Full-bleed background — keep sharp & vivid.
 * Only light edge gradients for text readability; no heavy dulling.
 */
export default function ParallaxBackground({ dimmed = false, loaded = false }: Props) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -inset-[2%] will-change-transform"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ 
          scale: loaded ? 1.0 : 1.08, 
          opacity: loaded ? 1 : 0 
        }}
        transition={{ 
          scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
        }}
        style={{
          transform: "translate3d(var(--px, 0px), var(--py, 0px), 0)",
          filter: dimmed
            ? "brightness(0.92) contrast(1.08) saturate(1.05)"
            : "brightness(1.06) contrast(1.1) saturate(1.08)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/tulips.jpg"
          alt="Portfolio background"
          className="h-full w-full object-cover object-center"
          draggable={false}
          decoding="async"
          fetchPriority="high"
          loading="eager"
          style={{ imageRendering: "auto" }}
        />
      </motion.div>

      {/* Soft readability wash — only near edges / text zones, image stays vivid */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-dusk/45 via-transparent to-dusk/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div 
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-dusk/55 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div 
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dusk/40 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Gentle spotlight vignette — lighter so colors remain rich */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: `radial-gradient(
            780px circle at var(--spot-x, 50%) var(--spot-y, 45%),
            transparent 0%,
            rgba(18, 12, 14, 0.28) 75%
          )`,
        }}
      />
    </div>
  );
}
