"use client";

import { useEffect, useState } from "react";
import { overlayClass } from "@/components/media/BackgroundVideo";
import { MediaSlot } from "@/components/media/MediaSlot";
import type { MediaId } from "@/data/media";
import { useReducedMotion } from "@/lib/env-hooks";

/**
 * The pictures in the hero slideshow, in order.
 * To use 3 pictures instead of 4, delete one line. To add a 5th, add a slot in media.ts and a line here.
 */
const slides: MediaId[] = ["hero-slide-1", "hero-slide-2", "hero-slide-3", "hero-slide-4"];

/** Seconds each picture stays on screen. */
const SECONDS_PER_SLIDE = 6;

interface HeroSlideshowProps {
  /** Stops the slideshow (the hero Pause button). */
  paused?: boolean;
}

/** Full-screen hero background: pictures fade into each other with a slow zoom. Used on computers and tablets. */
export function HeroSlideshow({ paused = false }: HeroSlideshowProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  // Start the slow zoom of the first picture one frame after it appears.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setStarted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % slides.length),
      SECONDS_PER_SLIDE * 1000,
    );
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      {slides.map((id, index) => {
        const on = index === active;
        return (
          <div
            key={id}
            aria-hidden={!on}
            className="absolute inset-0"
            style={{
              opacity: on ? 1 : 0,
              transform: reduced ? "none" : `scale(${started && on ? 1.08 : 1})`,
              transition: reduced
                ? "none"
                : on
                  ? "opacity 1.8s ease-in-out, transform 9s linear"
                  : "opacity 1.8s ease-in-out, transform 0s linear 1.9s",
            }}
          >
            <MediaSlot id={id} priority={index === 0} className="h-full w-full" sizes="100vw" />
          </div>
        );
      })}
      <div className={`pointer-events-none absolute inset-0 ${overlayClass.hero}`} />
    </div>
  );
}
