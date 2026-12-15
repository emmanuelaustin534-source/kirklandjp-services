"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";
import { isExternal } from "@/data/media";
import { cn } from "@/lib/utils";

interface MediaImageProps {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** "cover" fills the box, "contain" shows the whole photo. */
  fit?: "cover" | "contain";
  hideLabel?: boolean;
  /** Called once if the file is missing or fails to load. */
  onFailed?: () => void;
}

/**
 * next/image that falls back to the gold placeholder when the file is missing.
 * The parent must be position: relative with a reserved size (aspect ratio or height).
 */
export function MediaImage({
  src,
  alt,
  label,
  priority = false,
  sizes = "100vw",
  className,
  fit = "cover",
  hideLabel = false,
  onFailed,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  const fail = useCallback(() => {
    setFailed(true);
    onFailed?.();
  }, [onFailed]);

  // Catches images that already failed before React attached its handlers (server-rendered pages).
  const checkRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth === 0) fail();
    },
    [fail],
  );

  if (failed) {
    return <MediaPlaceholder label={label} hideLabel={hideLabel} />;
  }

  return (
    <Image
      ref={checkRef}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isExternal(src)}
      onError={fail}
      className={cn(fit === "cover" ? "object-cover" : "object-contain", className)}
    />
  );
}
