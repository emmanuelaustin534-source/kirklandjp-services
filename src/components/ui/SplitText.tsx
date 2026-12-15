"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/env-hooks";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  /** Words in this list get the gold sheen. */
  highlight?: string[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
  /** Start immediately on load (hero) instead of when scrolled into view. */
  immediate?: boolean;
}

const Tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p };

/**
 * Splits a headline into words and lifts each word out of a hidden line.
 * Transform and opacity only. Plain text for screen readers.
 */
export function SplitText({
  text,
  highlight = [],
  className,
  delay = 0,
  as = "h2",
  immediate = false,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const Tag = Tags[as];
  const words = text.split(" ");
  const highlighted = highlight.map((h) => h.toLowerCase().replace(/[^a-z0-9&]/g, ""));

  return (
    <Tag
      className={cn(className)}
      aria-label={text}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: reduced ? 0 : 0.07, delayChildren: delay }}
    >
      {words.map((word, index) => {
        const isGold = highlighted.includes(word.toLowerCase().replace(/[^a-z0-9&]/g, ""));
        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          >
            <motion.span
              className={cn("inline-block", isGold && "gold-text gold-sheen")}
              variants={{
                hidden: reduced ? { opacity: 1, y: "0%" } : { y: "110%", opacity: 0 },
                visible: { y: "0%", opacity: 1 },
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}
