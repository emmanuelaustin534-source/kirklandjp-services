"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";
import { getMedia, type MediaId } from "@/data/media";
import { useIsClient } from "@/lib/env-hooks";
import { useFocusTrap } from "@/lib/hooks";
import { lockScroll, unlockScroll } from "@/lib/lenis-store";

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  mediaId: MediaId;
  title?: string;
}

/**
 * Lightbox for a video with sound and full controls.
 * Closes with Esc, the close button, or a click on the dark backdrop. Focus stays inside.
 */
export function VideoModal({ open, onClose, mediaId, title }: VideoModalProps) {
  const slot = getMedia(mediaId);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const mounted = useIsClient();

  useFocusTrap(dialogRef, open);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/92 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={title ?? slot.alt}
            tabIndex={-1}
            className="relative w-full max-w-5xl outline-none"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-charcoal text-ivory transition hover:border-gold-500 hover:text-gold-300"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-charcoal shadow-2xl shadow-black/60">
              {failed ? (
                <MediaPlaceholder label={slot.label} />
              ) : (
                <video
                  className="absolute inset-0 h-full w-full bg-black object-contain"
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  poster={slot.poster}
                  aria-label={slot.alt}
                  onError={() => setFailed(true)}
                >
                  <source src={slot.src} type="video/mp4" onError={() => setFailed(true)} />
                  {slot.captions && (
                    <track kind="captions" src={slot.captions} srcLang="en" label="English" />
                  )}
                </video>
              )}
            </div>
            {title && <p className="mt-3 text-center text-sm text-muted">{title}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
