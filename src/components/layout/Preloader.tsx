"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { prefersReducedMotion } from "@/lib/env-hooks";

const SESSION_KEY = "kjp-preloaded";

/**
 * Branded preloader, shown once per browser session.
 * An inline script in layout.tsx sets data-preloaded on <html> when it was already shown,
 * and the CSS rule below hides it instantly so returning visitors never see a flash.
 */
export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let already = false;
    try {
      already = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      already = false;
    }
    const duration = already ? 0 : prefersReducedMotion() ? 500 : 1700;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Private mode: ignore.
      }
      setDone(true);
    }, duration);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          data-preloader
          role="status"
          aria-label="Loading Kirkland JP Limo Services"
          className="grain fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glow-gold pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2" />
          <motion.div
            className="relative z-[2] text-center"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-4xl font-medium tracking-wide gold-text sm:text-5xl">
              Kirkland JP
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.5em] text-gold-500">
              Limo Services
            </p>
            <div className="mx-auto mt-8 h-px w-40 overflow-hidden bg-line">
              <motion.div
                className="bg-gold-gradient h-full w-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-6 text-xs tracking-[0.2em] text-muted">{site.tagline}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
