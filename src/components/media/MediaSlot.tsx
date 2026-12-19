"use client";

import { useState } from "react";
import {
  BackgroundVideo,
  overlayClass,
  type OverlayKind,
} from "@/components/media/BackgroundVideo";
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
  const [mobileFailed, setMobileFailed] = useState(false);
  const mobileSrc = slot.type === "image" && !mobileFailed ? slot.mobileSrc : undefined;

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
          {mobileSrc ? (
            <>
              {/* Phones get the portrait picture. If it is missing, they fall back to the main one. */}
              <div className="absolute inset-0 md:hidden">
                <MediaImage
                  src={mobileSrc}
                  alt={slot.alt}
                  label={slot.label}
                  sizes="100vw"
                  fit={fit}
                  hideLabel={hideLabel}
                  className={imgClassName}
                  onFailed={() => setMobileFailed(true)}
                />
              </div>
              <div className="absolute inset-0 hidden md:block">
                <MediaImage
                  src={slot.src}
                  alt={slot.alt}
                  label={slot.label}
                  sizes={sizes}
                  fit={fit}
                  hideLabel={hideLabel}
                  className={imgClassName}
                />
              </div>
            </>
          ) : (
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
          )}
          {overlay !== "none" && (
            <div className={cn("pointer-events-none absolute inset-0", overlayClass[overlay])} />
          )}
        </>
      )}
    </div>
  );
}
