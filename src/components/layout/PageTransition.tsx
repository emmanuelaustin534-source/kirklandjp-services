"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Smooth page transition. Fades only (opacity), so pinned GSAP sections are never
 * placed inside a transformed parent.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
