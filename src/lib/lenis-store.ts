"use client";

import type Lenis from "lenis";

let instance: Lenis | null = null;
let locks = 0;

export function setLenis(next: Lenis | null): void {
  instance = next;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Stops page scrolling (for modals). Calls can be nested. */
export function lockScroll(): void {
  locks += 1;
  if (locks === 1) {
    instance?.stop();
    document.documentElement.style.overflow = "hidden";
  }
}

export function unlockScroll(): void {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.documentElement.style.overflow = "";
    instance?.start();
  }
}
