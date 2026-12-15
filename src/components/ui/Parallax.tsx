"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/env-hooks";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** How far the content drifts, as a percent of its own height. */
  amount?: number;
}

/**
 * Scroll parallax with GSAP ScrollTrigger (transform only).
 * The inner layer is taller than the frame so the edges never show.
 */
export function Parallax({ children, className, amount = 10 }: ParallaxProps) {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frameEl = frame.current;
    const layerEl = layer.current;
    if (!frameEl || !layerEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        layerEl,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: { trigger: frameEl, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, frameEl);
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={frame} className={cn("absolute inset-0 overflow-hidden", className)}>
      <div
        ref={layer}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `-${amount + 2}%`, bottom: `-${amount + 2}%` }}
      >
        {children}
      </div>
    </div>
  );
}
