"use client";

import { useState } from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryFilters, galleryItems, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

type Filter = "all" | GalleryCategory;

/** Filter tabs (All, Fleet, Airports, Events, Videos) above the masonry grid. */
export function GalleryFilter() {
  const [filter, setFilter] = useState<Filter>("all");
  const items = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  return (
    <div>
      <div role="tablist" aria-label="Gallery filter" className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {galleryFilters.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            type="button"
            aria-selected={filter === tab.id}
            aria-controls="gallery-panel"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "shrink-0 rounded-full border px-6 py-2.5 text-sm tracking-wide transition",
              filter === tab.id
                ? "border-gold-500 bg-gold-500 font-medium text-ink"
                : "border-line text-ivory hover:border-gold-500/60 hover:text-gold-300",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div id="gallery-panel" role="tabpanel" aria-labelledby={`tab-${filter}`} className="mt-10">
        <GalleryGrid key={filter} items={items} />
      </div>
    </div>
  );
}
