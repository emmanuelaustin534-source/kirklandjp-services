"use client";

import { useEffect, useRef } from "react";
import { useCanHover, useReducedMotion } from "@/lib/env-hooks";

/**
 * Cursor-follow label (desktop only).
 * Add data-cursor="Play" (or any short word) to any element and a small gold label
 * follows the pointer while it is over that element.
 */
export function CursorLabel() {
  const canHover = useCanHover();
  const reduced = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!canHover) return;
    const node = dot.current;
    const label = text.current;
    if (!node || !label) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let visible = false;
    let frame = 0;

    const render = () => {
      x += (targetX - x) * (reduced ? 1 : 0.22);
      y += (targetY - y) * (reduced ? 1 : 0.22);
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${visible ? 1 : 0.4})`;
      node.style.opacity = visible ? "1" : "0";
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const el = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (el) {
        label.textContent = el.dataset.cursor ?? "";
        visible = true;
      } else {
        visible = false;
      }
    };
    const onLeave = () => {
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [canHover, reduced]);

  if (!canHover) return null;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[250] flex h-20 w-20 items-center justify-center rounded-full bg-gold-500/95 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink opacity-0 shadow-lg shadow-black/50 transition-opacity duration-200"
    >
      <span ref={text} />
    </div>
  );
}
