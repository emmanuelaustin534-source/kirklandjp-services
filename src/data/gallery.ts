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
  { id: "g01", mediaId: "gallery-01", category: "fleet", aspect: "landscape", caption: "Dusk arrival" },
  { id: "g02", mediaId: "gallery-02", category: "events", aspect: "portrait", caption: "A door opened with care" },
  { id: "g03", mediaId: "gallery-03", category: "airports", aspect: "square", caption: "Luggage loaded" },
  { id: "r1", mediaId: "reel-1", category: "videos", aspect: "portrait", caption: "Reel: the door" },
  { id: "g04", mediaId: "gallery-04", category: "airports", aspect: "landscape", caption: "Airport arrival" },
  { id: "g05", mediaId: "gallery-05", category: "fleet", aspect: "portrait", caption: "City lights from the back seat" },
  { id: "g06", mediaId: "gallery-06", category: "fleet", aspect: "landscape", caption: "Luxury SUV at the hotel" },
  { id: "r3", mediaId: "reel-3", category: "videos", aspect: "portrait", caption: "Reel: city lights" },
  { id: "g07", mediaId: "gallery-07", category: "events", aspect: "landscape", caption: "Sprinter at an event" },
  { id: "g08", mediaId: "gallery-08", category: "events", aspect: "portrait", caption: "A formal arrival" },
  { id: "g09", mediaId: "gallery-09", category: "fleet", aspect: "square", caption: "Interior detail" },
  { id: "r2", mediaId: "reel-2", category: "videos", aspect: "portrait", caption: "Reel: loading up" },
  { id: "g10", mediaId: "gallery-10", category: "airports", aspect: "landscape", caption: "Terminal curb at dusk" },
  { id: "g11", mediaId: "gallery-11", category: "events", aspect: "portrait", caption: "Your chauffeur" },
  { id: "g12", mediaId: "gallery-12", category: "fleet", aspect: "square", caption: "Detail" },
  { id: "r4", mediaId: "reel-4", category: "videos", aspect: "landscape", caption: "Reel: airport arrival" },
];

/** Home page preview: 6 photos and 2 reels. */
export const galleryPreviewIds: string[] = [
  "g01",
  "g02",
  "r1",
  "g05",
  "g06",
  "g08",
  "r3",
  "g09",
];
