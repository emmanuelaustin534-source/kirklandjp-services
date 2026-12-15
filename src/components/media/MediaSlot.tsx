"use client";

import { BackgroundVideo, overlayClass, type OverlayKind } from "@/components/media/BackgroundVideo";
import { MediaImage } from "@/components/media/MediaImage";
import { getMedia, type MediaId } from "@/data/media";
import { cn } from "@/lib/utils";

interface MediaSlotProps {
  /** A slot id from src/data/media.ts. */
  id: MediaId;
  /** Give the box its size here (aspect ratio or height) so nothing jumps while loading. */
  className?: string;
  imgClassName?: string;
  overlay?: OverlayKind;
  priority?: boolean;
  sizes?: string;
  paused?: boolean;
  fit?: "cover" | "contain";
  hideLabel?: boolean;
}

/**
 * Renders any photo or video from src/data/media.ts.
 * If the file is missing it shows a stylish gold placeholder, so the page always looks finished.
 */
export function MediaSlot({
  id,
  className,
  imgClassName,
  overlay = "none",
  priority = false,
  sizes = "100vw",
  paused = false,
  fit = "cover",
  hideLabel = false,
}: MediaSlotProps) {
  const slot = getMedia(id);

  return (
    <div className={cn("relative overflow-hidden bg-charcoal", className)}>
      {slot.type === "video" ? (
        <BackgroundVideo
          slot={slot}
          priority={priority}
          paused={paused}
          overlay={overlay}
          sizes={sizes}
        />
      ) : (
        <>
          <MediaImage
            src={slot.src}
            alt={slot.alt}
            label={slot.label}
            priority={priority}
            sizes={sizes}
            fit={fit}
            hideLabel={hideLabel}
            className={imgClassName}
          />
          {overlay !== "none" && (
            <div className={cn("pointer-events-none absolute inset-0", overlayClass[overlay])} />
          )}
        </>
      )}
    </div>
  );
}
