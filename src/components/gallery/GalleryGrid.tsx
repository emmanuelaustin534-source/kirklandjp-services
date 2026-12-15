"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/ui/Reveal";
import type { GalleryItem } from "@/data/gallery";
import { getMedia } from "@/data/media";
import { cn } from "@/lib/utils";

const aspectClass: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

interface GalleryGridProps {
  items: GalleryItem[];
  /** true: video tiles loop silently in the grid (home preview). false: poster only, video plays in the lightbox. */
  playTiles?: boolean;
}

/** Masonry grid with a lightbox. Arrow keys and swipe change the item. Videos play inside the lightbox. */
export function GalleryGrid({ items, playTiles = false }: GalleryGridProps) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {items.map((item, i) => {
          const slot = getMedia(item.mediaId);
          const isVideo = slot.type === "video";
          return (
            <Reveal as="li" key={item.id} delay={(i % 3) * 0.07} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setIndex(i)}
                data-cursor={isVideo ? "Play" : "View"}
                aria-haspopup="dialog"
                aria-label={`${isVideo ? "Play video" : "Open photo"}: ${item.caption}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-2xl border border-line",
                  aspectClass[item.aspect],
                )}
              >
                <div className="absolute inset-0 transition-transform duration-[1800ms] ease-out group-hover:scale-[1.05]">
                  {isVideo && !playTiles ? (
                    <div className="absolute inset-0 bg-charcoal">
                      {slot.poster && (
                        <MediaImage src={slot.poster} alt={slot.alt} label={slot.label} sizes="(min-width: 1024px) 33vw, 100vw" />
                      )}
                    </div>
                  ) : (
                    <MediaSlot id={item.mediaId} className="h-full w-full" sizes="(min-width: 1024px) 33vw, 100vw" />
                  )}
                </div>
                <div aria-hidden="true" className="overlay-card pointer-events-none absolute inset-0 opacity-70 transition-opacity group-hover:opacity-100" />
                {isVideo && (
                  <span aria-hidden="true" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold-300/60 bg-ink/60 text-gold-300 backdrop-blur">
                    <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm text-ivory">{item.caption}</span>
              </button>
            </Reveal>
          );
        })}
      </ul>
      <Lightbox
        items={items.map((item) => ({ mediaId: item.mediaId, caption: item.caption }))}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}
