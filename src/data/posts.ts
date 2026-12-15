import type { MediaId } from "@/data/media";

export interface PostSection {
  heading?: string;
  paragraphs: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. OWNER_TO_CONFIRM */
  date: string;
  readingTime: string;
  mediaId: MediaId;
  sections: PostSection[];
  related: { label: string; href: string }[];
}

/**
 * Blog posts are SUGGESTED content. OWNER_TO_CONFIRM
 * Switch the blog on or off with features.blog in src/data/site.ts.
 * No invented statistics, prices or terminal rules.
 */
export const posts: Post[] = [
  {
    slug: "how-early-should-you-book-an-airport-transfer",
    title: "How early should you book an airport transfer?",
    excerpt: "A simple guide to planning your ride so the trip starts calmly.",
    date: "2026-12-01", // OWNER_TO_CONFIRM
    readingTime: "2 min read",
    mediaId: "service-airport-transfers-photo",
    sections: [
      {
        paragraphs: [
          "The best time to book is as soon as your flight is confirmed. An early booking gives you a secured ride and one less thing to think about.",
        ],
      },
      {
        heading: "Book as soon as your plans are set",
        paragraphs: [
          "Choose your pickup, drop-off, date and vehicle, and you will receive instant confirmation. If your plans change later, contact us and we will help.",
        ],
      },
      {
        heading: "Busy travel periods",
        paragraphs: [
          "Holidays, large events and peak travel days are busy for everyone. If your trip falls on one of them, booking earlier is the safer choice.",
        ],
      },
      {
        heading: "Share your flight details",
        paragraphs: [
          "Flight details help your chauffeur plan the pickup. Send them when you book, and tell us if anything changes.",
        ],
      },
    ],
    related: [
      { label: "Airport Transfers", href: "/services/airport-transfers" },
      { label: "Airports we serve", href: "/airports" },
    ],
  },
  {
    slug: "lax-pickup-tips",
    title: "LAX pickup tips for a calmer arrival",
    excerpt: "Simple habits that make an airport pickup easier.",
    date: "2026-12-02", // OWNER_TO_CONFIRM
    readingTime: "2 min read",
    mediaId: "airport-lax",
    sections: [
      {
        paragraphs: [
          "Los Angeles International Airport (LAX) can feel busy. A little preparation helps your pickup go smoothly.",
        ],
      },
      {
        heading: "Share your details early",
        paragraphs: [
          "Give us your flight details and the number of passengers and bags when you book. That helps us choose the right vehicle.",
        ],
      },
      {
        heading: "Confirm the meeting point",
        paragraphs: [
          "Your chauffeur will confirm where to meet before your arrival. Keep your phone handy so it is easy to connect.",
        ],
      },
      {
        heading: "Travel light on decisions",
        paragraphs: [
          "Know your destination address before you land. It keeps the first minutes of your trip relaxed.",
        ],
      },
    ],
    related: [
      { label: "LAX transfers", href: "/airports/lax" },
      { label: "Book a ride", href: "/book" },
    ],
  },
  {
    slug: "corporate-travel-made-simple",
    title: "Corporate travel made simple",
    excerpt: "Why a professional chauffeur helps business trips run on time.",
    date: "2026-12-03", // OWNER_TO_CONFIRM
    readingTime: "2 min read",
    mediaId: "service-corporate-travel-photo",
    sections: [
      {
        paragraphs: [
          "Business travel works best when the ground portion takes care of itself. A professional chauffeur lets you focus on the work ahead.",
        ],
      },
      {
        heading: "Time to prepare",
        paragraphs: [
          "A quiet cabin gives you time to review notes, make calls or simply rest between meetings.",
        ],
      },
      {
        heading: "Punctual and polished",
        paragraphs: [
          "Arriving on time and well presented matters. Our chauffeurs aim for punctual pickups and a smooth journey.",
        ],
      },
      {
        heading: "Choose the right vehicle",
        paragraphs: [
          "The Premium Sedan suits one to three guests. For teams, the Executive Sprinter carries up to 12 passengers.",
        ],
      },
    ],
    related: [
      { label: "Corporate Travel", href: "/services/corporate-travel" },
      { label: "Our fleet", href: "/fleet" },
    ],
  },
  {
    slug: "planning-group-transport-for-events",
    title: "Planning group transport for events",
    excerpt: "A short checklist for weddings, concerts and special nights out.",
    date: "2026-12-04", // OWNER_TO_CONFIRM
    readingTime: "3 min read",
    mediaId: "service-events-photo",
    sections: [
      {
        paragraphs: [
          "Group transport takes the pressure off event days. A little planning keeps everyone together and on time.",
        ],
      },
      {
        heading: "Count your group",
        paragraphs: [
          "Know how many passengers and how much luggage you have. The Luxury SUV seats 6 and the Executive Sprinter seats up to 12.",
        ],
      },
      {
        heading: "Plan your timings",
        paragraphs: [
          "Decide pickup times and the route in advance. Share them with us so your chauffeur can plan around them.",
        ],
      },
      {
        heading: "Tell us about the occasion",
        paragraphs: [
          "Weddings, proms, concerts, sports games and wine country trips each have their own rhythm. Tell us what you have planned and we will help you choose the right setup.",
        ],
      },
    ],
    related: [
      { label: "Events and Special Occasions", href: "/services/events-special-occasions" },
      { label: "Executive Sprinter", href: "/fleet/executive-sprinter" },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
