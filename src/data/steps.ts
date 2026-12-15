import type { MediaId } from "@/data/media";

export interface Step {
  number: string;
  title: string;
  text: string;
  mediaId: MediaId;
}

/** Source: the client's current website ("How It Works"). */
export const steps: Step[] = [
  {
    number: "01",
    title: "Book your transfer",
    text: "Choose pickup, drop-off, date, and vehicle.",
    mediaId: "journey-book",
  },
  {
    number: "02",
    title: "Confirm your details",
    text: "Review ride details and receive instant confirmation.",
    mediaId: "journey-confirm",
  },
  {
    number: "03",
    title: "Meet your chauffeur",
    text: "Your driver arrives on time and ensures a smooth journey.",
    mediaId: "journey-chauffeur",
  },
];
