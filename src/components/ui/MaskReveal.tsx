"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/env-hooks";
import { cn } from "@/lib/utils";

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left";
}

/**
 * Image mask reveal. The frame stays still while the photo slides up into it
 * from behind a hidden edge. Uses transform only (no clip-path animation).
 */
export function MaskReveal({ children, className, delay = 0, direction = "up" }: MaskRevealProps) {
  const reduced = useReducedMotion();
  const from = direction === "up" ? { y: "18%" } : { x: "-18%" };
  const to = direction === "up" ? { y: "0%" } : { x: "0%" };

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        initial={reduced ? false : { ...from, scale: 1.12, opacity: 0 }}
        whileInView={{ ...to, scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
