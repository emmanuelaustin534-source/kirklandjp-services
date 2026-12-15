"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";
import { getMedia, type MediaId } from "@/data/media";
import { useIsClient } from "@/lib/env-hooks";
import { useFocusTrap } from "@/lib/hooks";
import { lockScroll, unlockScroll } from "@/lib/lenis-store";

export interface LightboxItem {
  mediaId: MediaId;
  caption?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  /** Index of the open item, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const SWIPE_DISTANCE = 60;

/**
 * Photo and video lightbox.
 * Keyboard: Left and Right arrows change item, Esc closes. Touch: swipe left or right.
 * Videos play inside the lightbox with controls.
 */
export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const open = index !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const mounted = useIsClient();
  const [failedVideos, setFailedVideos] = useState<string[]>([]);

  useFocusTrap(dialogRef, open);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (index === null || items.length === 0) return;
      onIndexChange((index + direction + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, onClose, go]);

  if (!mounted) return null;

  const item = index !== null ? items[index] : undefined;
  const slot = item ? getMedia(item.mediaId) : undefined;

  return createPortal(
    <AnimatePresence>
      {open && item && slot && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col bg-ink/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          data-lenis-prevent
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery viewer"
            tabIndex={-1}
            className="relative flex h-full w-full flex-col outline-none"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStart.current;
              const end = event.changedTouches[0]?.clientX;
              touchStart.current = null;
              if (start === null || end === undefined) return;
              const delta = end - start;
              if (Math.abs(delta) > SWIPE_DISTANCE) go(delta < 0 ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm text-muted" aria-live="polite">
                {(index ?? 0) + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-charcoal text-ivory transition hover:border-gold-500 hover:text-gold-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 px-4 sm:px-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.mediaId}
                  className="relative h-full w-full"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {slot.type === "video" ? (
                    failedVideos.includes(slot.id) ? (
                      <MediaPlaceholder label={slot.label} />
                    ) : (
                      <video
                        key={slot.src}
                        className="absolute inset-0 h-full w-full bg-black object-contain"
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster={slot.poster}
                        aria-label={slot.alt}
                        onError={() => setFailedVideos((list) => [...list, slot.id])}
                      >
                        <source
                          src={slot.src}
                          type="video/mp4"
                          onError={() => setFailedVideos((list) => [...list, slot.id])}
                        />
                      </video>
                    )
                  ) : (
                    <MediaImage
                      src={slot.src}
                      alt={slot.alt}
                      label={slot.label}
                      fit="contain"
                      sizes="100vw"
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous"
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-charcoal/90 text-ivory transition hover:border-gold-500 hover:text-gold-300 sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next"
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-charcoal/90 text-ivory transition hover:border-gold-500 hover:text-gold-300 sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <p className="px-6 py-4 text-center text-sm text-muted">{item.caption ?? slot.alt}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
