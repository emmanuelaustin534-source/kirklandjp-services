"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/env-hooks";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distance in px the element rises from. */
  y?: number;
  as?: "div" | "li" | "article" | "p" | "span";
}

const MotionTags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  p: motion.p,
  span: motion.span,
};

/** Fades and lifts content into view once. Transform and opacity only. */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Tag = MotionTags[as];

  return (
    <Tag
      className={cn(className)}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
