"use client";

import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/ui/Reveal";
import { getMedia, type MediaId } from "@/data/media";

/** Simple photo gallery with a lightbox (keyboard arrows and swipe). */
export function PhotoGallery({ ids }: { ids: MediaId[] }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {ids.map((id, i) => (
          <Reveal as="li" key={id} delay={i * 0.06}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-haspopup="dialog"
              aria-label={`Open photo: ${getMedia(id).alt}`}
              data-cursor="View"
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line"
            >
              <div className="absolute inset-0 transition-transform duration-[1800ms] ease-out group-hover:scale-[1.06]">
                <MediaSlot id={id} overlay="soft" className="h-full w-full" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            </button>
          </Reveal>
        ))}
      </ul>
      <Lightbox
        items={ids.map((id) => ({ mediaId: id, caption: getMedia(id).alt }))}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}
