import type { MediaId } from "@/data/media";

export interface Testimonial {
  id: string;
  name: string;
  /** Titles are blank on the client's current site. OWNER_TO_CONFIRM before showing any title. */
  role: string;
  quote: string;
  rating: 5;
}

/** Source: the client's current website. Names and quotes are the client's own. */
export const testimonials: Testimonial[] = [
  {
    id: "james-mitchell",
    name: "James Mitchell",
    role: "", // OWNER_TO_CONFIRM
    quote: "Kirkland JP made my airport transfer seamless and luxurious.",
    rating: 5,
  },
  {
    id: "sophia-carter",
    name: "Sophia Carter",
    role: "", // OWNER_TO_CONFIRM
    quote: "Professional chauffeur, clean vehicle, excellent service.",
    rating: 5,
  },
  {
    id: "robert-nguyen",
    name: "Robert Nguyen",
    role: "", // OWNER_TO_CONFIRM
    quote: "Always on time for business travel.",
    rating: 5,
  },
];

/** Optional video testimonial slot. Shows a placeholder until the client adds a clip. */
export const videoTestimonial: { enabled: boolean; mediaId: MediaId; caption: string } = {
  enabled: false,
  mediaId: "testimonial-video",
  caption: "Video testimonial placeholder", // OWNER_TO_CONFIRM
};
