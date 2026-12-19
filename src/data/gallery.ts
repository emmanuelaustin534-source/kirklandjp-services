import type { MediaId } from "@/data/media";

export type GalleryCategory = "fleet" | "airports" | "events" | "videos";

export interface GalleryItem {
  id: string;
  mediaId: MediaId;
  category: GalleryCategory;
  /** Layout hint for the masonry grid. */
  aspect: "portrait" | "landscape" | "square";
  caption: string;
}

export const galleryFilters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fleet", label: "Fleet" },
  { id: "airports", label: "Airports" },
  { id: "events", label: "Events" },
  { id: "videos", label: "Videos" },
];

/** To add a gallery item: add a slot in media.ts, then add a line here. */
export const galleryItems: GalleryItem[] = [
  {
    id: "g01",
    mediaId: "gallery-01",
    category: "fleet",
    aspect: "landscape",
    caption: "Dusk arrival",
  },
  {
    id: "g02",
    mediaId: "gallery-02",
    category: "events",
    aspect: "portrait",
    caption: "A door opened with care",
  },

  {
    id: "g05",
    mediaId: "gallery-05",
    category: "fleet",
    aspect: "portrait",
    caption: "City lights from the back seat",
  },
  {
    id: "g06",
    mediaId: "gallery-06",
    category: "fleet",
    aspect: "landscape",
    caption: "Luxury SUV at the hotel",
  },

  {
    id: "g09",
    mediaId: "gallery-09",
    category: "fleet",
    aspect: "square",
    caption: "Interior detail",
  },

  {
    id: "g10",
    mediaId: "gallery-10",
    category: "airports",
    aspect: "landscape",
    caption: "Terminal curb at dusk",
  },
];

/** Home page preview: 6 photos and 2 reels. */
export const galleryPreviewIds: string[] = ["g01", "g02", "g05", "g06", "g09"];
