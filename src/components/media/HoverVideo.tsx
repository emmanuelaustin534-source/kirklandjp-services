"use client";

import { useEffect, useRef, useState } from "react";
import { BackgroundVideo } from "@/components/media/BackgroundVideo";
import { getMedia, type MediaId } from "@/data/media";
import { useCanHover } from "@/lib/env-hooks";

interface HoverVideoProps {
  /** Video slot id. */
  videoId: MediaId;
}

/**
 * A short preview clip that plays over a photo while the card is hovered.
 * - Desktop with a mouse only. Touch screens show the photo only.
 * - The video file is not requested until the first hover.
 * Place it inside a parent that has the attribute data-hover-card.
 */
export function HoverVideo({ videoId }: HoverVideoProps) {
  const canHover = useCanHover();
  const holder = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const node = holder.current;
    if (!node || !canHover) return;
    const card = node.closest<HTMLElement>("[data-hover-card]") ?? node.parentElement;
    if (!card) return;

    const enter = () => {
      setArmed(true);
      setHovering(true);
    };
    const leave = () => setHovering(false);

    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focusin", enter);
    card.addEventListener("focusout", leave);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", enter);
      card.removeEventListener("focusout", leave);
    };
  }, [canHover]);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className={`only-hover pointer-events-none absolute inset-0 transition-opacity duration-700 ${
        hovering ? "opacity-100" : "opacity-0"
      }`}
    >
      {canHover && armed && (
        <BackgroundVideo slot={getMedia(videoId)} layer="overlay" active={hovering} overlay="none" />
      )}
    </div>
  );
}
