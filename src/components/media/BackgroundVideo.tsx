"use client";

import { useCallback, useEffect, useState } from "react";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";
import type { MediaSlot } from "@/data/media";
import { useIsMobileViewport, usePlaybackAllowed } from "@/lib/env-hooks";
import { useInViewport, useTabVisible } from "@/lib/hooks";
import { release, requestPause, requestPlay } from "@/lib/video-manager";
import { cn } from "@/lib/utils";

export type OverlayKind = "none" | "hero" | "card" | "soft";

export const overlayClass: Record<OverlayKind, string> = {
  none: "",
  hero: "overlay-hero",
  card: "overlay-card",
  soft: "overlay-soft",
};

interface BackgroundVideoProps {
  slot: MediaSlot;
  /** Hero: poster loads with priority and desktop preloads the whole video. */
  priority?: boolean;
  /** Visitor pause (the hero has a Pause/Play button). */
  paused?: boolean;
  /** External gate, for example "only while the card is hovered". */
  active?: boolean;
  /**
   * "full": poster (or placeholder) plus video.
   * "overlay": only the video, laid on top of something else. Shows nothing if it cannot play.
   */
  layer?: "full" | "overlay";
  overlay?: OverlayKind;
  sizes?: string;
  className?: string;
  onFailed?: () => void;
}

/**
 * Autoplaying, muted, looping, inline video with a poster that shows immediately.
 * - Plays only while visible and while the tab is visible.
 * - Never more than 2 videos at once (see video-manager).
 * - Poster only when motion is reduced, Save-Data is on, or the connection is 2g/3g.
 * - Uses the smaller mobileSrc on phone-sized screens.
 */
export function BackgroundVideo({
  slot,
  priority = false,
  paused = false,
  active = true,
  layer = "full",
  overlay = "soft",
  sizes = "100vw",
  className,
  onFailed,
}: BackgroundVideoProps) {
  const allowed = usePlaybackAllowed();
  const isMobile = useIsMobileViewport();
  const tabVisible = useTabVisible();
  const { ref: viewRef, inView } = useInViewport<HTMLDivElement>("120px");

  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const attach = useCallback((el: HTMLVideoElement | null) => {
    if (el) {
      el.muted = true;
      el.defaultMuted = true;
    }
    setVideo(el);
  }, []);

  const fail = useCallback(() => {
    setFailed(true);
    onFailed?.();
  }, [onFailed]);

  const shouldPlay = allowed && inView && tabVisible && !paused && active && !failed;

  useEffect(() => {
    if (!video) return;
    if (shouldPlay) requestPlay(video);
    else requestPause(video);
  }, [video, shouldPlay]);

  useEffect(() => {
    if (!video) return;
    return () => release(video);
  }, [video]);

  const src = isMobile && slot.mobileSrc ? slot.mobileSrc : slot.src;
  const mountVideo = allowed && !failed;

  return (
    <div ref={viewRef} className={cn("absolute inset-0 overflow-hidden", className)}>
      {layer === "full" &&
        (slot.poster ? (
          <MediaImage
            src={slot.poster}
            alt={slot.alt}
            label={slot.label}
            priority={priority}
            sizes={sizes}
          />
        ) : (
          <MediaPlaceholder label={slot.label} />
        ))}

      {mountVideo && (
        <video
          key={src}
          ref={attach}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0",
          )}
          muted
          loop
          playsInline
          preload={priority && !isMobile ? "auto" : "metadata"}
          poster={undefined}
          aria-label={slot.alt}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setReady(true)}
          onError={fail}
        >
          {slot.webmSrc && !(isMobile && slot.mobileSrc) && (
            <source src={slot.webmSrc} type="video/webm" />
          )}
          <source src={src} type="video/mp4" onError={fail} />
        </video>
      )}

      {overlay !== "none" && layer === "full" && (
        <div className={cn("pointer-events-none absolute inset-0", overlayClass[overlay])} />
      )}
    </div>
  );
}
