"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gold bar at the top that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="bg-gold-gradient fixed inset-x-0 top-0 z-[110] h-[2px] origin-left"
      style={{ scaleX }}
    />
  );
}
