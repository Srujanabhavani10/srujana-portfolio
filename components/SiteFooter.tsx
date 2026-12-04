"use client";

import { motion } from "framer-motion";

export default function SiteFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.6 }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-dusk/90 via-dusk/40 to-transparent pb-3 pt-10"
    >
      <p className="text-center font-mono text-[10px] tracking-[0.22em] text-petal/35">
        © 2026 Srujana Bhavani · Hyderabad, India
      </p>
      <p className="mt-1 text-center font-mono text-[9px] tracking-[0.15em] text-petal/40">
        Open to software engineering roles & internships
      </p>
    </motion.footer>
  );
}
