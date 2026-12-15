"use client";

import { useSyncExternalStore } from "react";

interface NetworkInformationLike extends EventTarget {
  effectiveType?: string;
  saveData?: boolean;
}

type NavigatorWithConnection = Navigator & { connection?: NetworkInformationLike };

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as NavigatorWithConnection).connection;
}

/** Read straight from the browser (for use inside effects and event handlers). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeMedia(query: string) {
  return (callback: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  };
}

/** true when the visitor asks for less motion. Server snapshot is false. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeMedia("(prefers-reduced-motion: reduce)"),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function subscribePlayback(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  const conn = getConnection();
  conn?.addEventListener("change", callback);
  return () => {
    mq.removeEventListener("change", callback);
    conn?.removeEventListener("change", callback);
  };
}

function playbackSnapshot(): boolean {
  if (prefersReducedMotion()) return false;
  const conn = getConnection();
  if (conn?.saveData) return false;
  if (conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "3g") {
    return false;
  }
  return true;
}

/**
 * true only when it is fine to load and play video:
 * no reduced motion, no Save-Data, and not a 2g/3g connection.
 * Server snapshot is false, so the poster always paints first.
 */
export function usePlaybackAllowed(): boolean {
  return useSyncExternalStore(subscribePlayback, playbackSnapshot, () => false);
}

const noopSubscribe = () => () => {};

/** false on the server and during hydration, true afterwards (safe for portals). */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

/** true on devices with a real mouse (hover previews, custom cursor). */
export function useCanHover(): boolean {
  return useSyncExternalStore(
    subscribeMedia("(hover: hover) and (pointer: fine)"),
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => false,
  );
}

/** true on phone-sized viewports (768px and below). */
export function useIsMobileViewport(): boolean {
  return useSyncExternalStore(
    subscribeMedia("(max-width: 768px)"),
    () => window.matchMedia("(max-width: 768px)").matches,
    () => false,
  );
}

/** true on tablets and desktops (used to switch layouts without hydration flicker). */
export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeMedia("(min-width: 1024px)"),
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}
