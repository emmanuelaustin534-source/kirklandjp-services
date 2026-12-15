import type { MediaId } from "@/data/media";

export type ServiceSlug =
  | "airport-transfers"
  | "corporate-travel"
  | "private-chauffeur"
  | "events-special-occasions";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Short line. For the first three services this is the client's own wording. */
  summary: string;
  /** SEO title and description. OWNER_TO_CONFIRM */
  metaTitle: string;
  metaDescription: string;
  intro: string;
  whoFor: string[];
  included: string[];
  /** Best-fit vehicle slugs. */
  vehicles: string[];
  /** Relevant airport slugs. */
  airports: string[];
  faqIds: string[];
  videoId: MediaId;
  photoId: MediaId;
  /** Gallery photo ids for the photo strip. */
  stripIds: MediaId[];
  /** true = the page was suggested by the developer. OWNER_TO_CONFIRM */
  suggested: boolean;
}

export const services: Service[] = [
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    summary: "Private transfers to and from major California airports.",
    metaTitle: "Airport Transfers in California",
    metaDescription:
      "Private airport transfers to and from major California airports. Professional chauffeurs, luxury vehicles and punctual pickups.",
    // OWNER_TO_CONFIRM: intro, whoFor, included
    intro:
      "Start and finish your trip without stress. Your chauffeur meets you on time and takes you straight to your destination in a premium vehicle.",
    whoFor: [
      "Travelers who want a calm start or end to a flight",
      "Families and groups with luggage",
      "Guests arriving for business or leisure",
    ],
    included: [
      "Private transfer to or from the airport",
      "Professional chauffeur",
      "Licensed luxury vehicle",
      "Instant confirmation",
      "Flight monitoring",
      "Meet-and-greet",
    ],
    vehicles: ["premium-sedan", "luxury-suv", "executive-sprinter"],
    airports: ["lax", "vny", "sna", "lgb", "bur", "san", "psp"],
    faqIds: ["how-to-book", "flight-number", "flight-delays", "passengers-luggage"],
    videoId: "service-airport-transfers",
    photoId: "service-airport-transfers-photo",
    stripIds: ["gallery-04", "gallery-03", "gallery-10"],
    suggested: false,
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    summary: "Professional transportation for executives and business clients.",
    metaTitle: "Corporate Chauffeur Service in California",
    metaDescription:
      "Professional transportation for executives and business clients across California. Punctual, polished and discreet chauffeur service.",
    // OWNER_TO_CONFIRM: intro, whoFor, included
    intro:
      "Arrive prepared. A quiet cabin, a professional driver and a punctual pickup let you work, rest or simply focus on the day ahead.",
    whoFor: [
      "Executives and business travelers",
      "Teams traveling to meetings or events",
      "Companies that value punctual, polished service",
    ],
    included: [
      "Professional chauffeur",
      "Premium sedan, SUV or Sprinter",
      "Punctual pickups",
      "Instant confirmation",
      "Airport and point-to-point service",
    ],
    vehicles: ["premium-sedan", "luxury-suv", "executive-sprinter"],
    airports: ["lax", "vny", "bur", "sna"],
    faqIds: ["corporate-accounts", "pricing", "how-to-book", "changes"],
    videoId: "service-corporate-travel",
    photoId: "service-corporate-travel-photo",
    stripIds: ["gallery-09", "gallery-11", "gallery-05"],
    suggested: false,
  },
  {
    slug: "private-chauffeur",
    title: "Private Chauffeur",
    summary: "Luxury hourly and point-to-point service for any occasion.",
    metaTitle: "Private Chauffeur Service in California",
    metaDescription:
      "Luxury hourly and point-to-point private chauffeur service across California for any occasion.",
    // OWNER_TO_CONFIRM: intro, whoFor, included
    intro:
      "Your driver, your schedule. Book by the hour or point to point and travel in comfort for any occasion.",
    whoFor: [
      "Guests who want a car and driver for the day",
      "Visitors exploring California",
      "Anyone who prefers to be driven",
    ],
    included: [
      "Luxury hourly service",
      "Point-to-point service",
      "Professional chauffeur",
      "Choice of vehicle",
    ],
    vehicles: ["premium-sedan", "luxury-suv", "executive-sprinter"],
    airports: ["lax", "sna", "lgb", "san"],
    faqIds: ["hourly-service", "pricing", "how-to-book", "changes"],
    videoId: "service-private-chauffeur",
    photoId: "service-private-chauffeur-photo",
    stripIds: ["gallery-02", "gallery-11", "gallery-06"],
    suggested: false,
  },
  {
    slug: "events-special-occasions",
    title: "Events and Special Occasions",
    summary: "Arrive in style for weddings, proms, concerts, game days and more.",
    metaTitle: "Chauffeur Service for Events and Special Occasions",
    metaDescription:
      "Chauffeur transportation for weddings, proms, nights out, concerts, sports games and wine country trips across California.",
    // OWNER_TO_CONFIRM: the whole page (suggested extra use of Private Chauffeur)
    intro:
      "Special occasions deserve a calm, polished arrival. Events and Special Occasions is an extra use of our Private Chauffeur service, so you can enjoy the moment while we handle the drive.",
    whoFor: [
      "Wedding parties and guests",
      "Proms and nights out",
      "Concert and sports game outings",
      "Wine country trips",
    ],
    included: [
      "Private Chauffeur service",
      "Vehicle sized to your group",
      "Professional chauffeur",
      "Planned pickup times",
    ],
    vehicles: ["luxury-suv", "executive-sprinter", "premium-sedan"],
    airports: ["lax", "sna", "psp", "san"],
    faqIds: ["event-transport", "larger-groups", "pricing", "changes"],
    videoId: "service-events",
    photoId: "service-events-photo",
    stripIds: ["gallery-08", "gallery-07", "gallery-01"],
    suggested: true,
  },
];

export const occasionTypes = [
  "Weddings",
  "Proms",
  "Nights out",
  "Concerts",
  "Sports games",
  "Wine country trips",
]; // OWNER_TO_CONFIRM

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
