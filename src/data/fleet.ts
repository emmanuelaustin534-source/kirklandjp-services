import type { MediaId } from "@/data/media";

export type VehicleSlug = "premium-sedan" | "luxury-suv" | "executive-sprinter";

export interface Vehicle {
  slug: VehicleSlug;
  name: string;
  /** Model name from the client's site. The SUV model is not stated by the client. */
  model: string;
  /** Client's own wording. */
  summary: string;
  passengers: number;
  luggage: number;
  intro: string; // OWNER_TO_CONFIRM
  bestFor: string[]; // OWNER_TO_CONFIRM
  features: string[]; // OWNER_TO_CONFIRM (developer-written, not from the client)
  /** Services this vehicle suits. */
  services: string[];
  coverId: MediaId;
  videoId: MediaId;
  galleryIds: MediaId[];
  metaTitle: string;
  metaDescription: string;
}

export const fleetHeading = {
  title: "Make Your Trip Your Way With Us",
  text: "Licensed vehicles. Professional drivers. Premium service.",
};

export const fleet: Vehicle[] = [
  {
    slug: "premium-sedan",
    name: "Premium Sedan",
    model: "Mercedes E-Class",
    summary: "Elegant, premium comfort for business travel.",
    passengers: 3,
    luggage: 3,
    intro:
      "The Mercedes E-Class is our choice for business travel and quiet airport runs. It is elegant, comfortable and made for one to three guests.",
    bestFor: ["Business travel", "Airport transfers", "Couples and solo travelers"],
    features: [
      "Licensed vehicle",
      "Professional chauffeur",
      "Comfortable rear seating",
      "Room for 3 pieces of luggage",
    ],
    services: ["airport-transfers", "corporate-travel", "private-chauffeur"],
    coverId: "fleet-premium-sedan-cover",
    videoId: "fleet-premium-sedan",
    galleryIds: [
      "fleet-premium-sedan-1",
      "fleet-premium-sedan-2",
      "fleet-premium-sedan-3",
      "fleet-premium-sedan-4",
    ],
    metaTitle: "Premium Sedan - Mercedes E-Class Chauffeur",
    metaDescription:
      "Book the Premium Sedan (Mercedes E-Class) with a professional chauffeur. 3 passengers, 3 pieces of luggage. Ideal for business travel.",
  },
  {
    slug: "luxury-suv",
    name: "Luxury SUV",
    model: "Luxury SUV",
    summary: "Spacious and comfortable for families or groups.",
    passengers: 6,
    luggage: 6,
    intro:
      "Space for the whole family or a small group. The Luxury SUV pairs generous room with a smooth, comfortable ride.",
    bestFor: ["Families", "Small groups", "Airport transfers with extra luggage"],
    features: [
      "Licensed vehicle",
      "Professional chauffeur",
      "Spacious cabin",
      "Room for 6 pieces of luggage",
    ],
    services: ["airport-transfers", "private-chauffeur", "events-special-occasions"],
    coverId: "fleet-luxury-suv-cover",
    videoId: "fleet-luxury-suv",
    galleryIds: [
      "fleet-luxury-suv-1",
      "fleet-luxury-suv-2",
      "fleet-luxury-suv-3",
      "fleet-luxury-suv-4",
    ],
    metaTitle: "Luxury SUV Chauffeur Service",
    metaDescription:
      "Book the Luxury SUV with a professional chauffeur. 6 passengers, 6 pieces of luggage. Spacious and comfortable for families or groups.",
  },
  {
    slug: "executive-sprinter",
    name: "Executive Sprinter",
    model: "Mercedes Sprinter",
    summary: "Perfect for larger groups and events.",
    passengers: 12,
    luggage: 12,
    intro:
      "The Mercedes Sprinter moves larger groups together. It suits events, team travel and group airport arrivals.",
    bestFor: ["Larger groups", "Events and special occasions", "Team and corporate travel"],
    features: [
      "Licensed vehicle",
      "Professional chauffeur",
      "Seating for up to 12 passengers",
      "Room for 12 pieces of luggage",
    ],
    services: ["airport-transfers", "corporate-travel", "events-special-occasions"],
    coverId: "fleet-executive-sprinter-cover",
    videoId: "fleet-executive-sprinter",
    galleryIds: [
      "fleet-executive-sprinter-1",
      "fleet-executive-sprinter-2",
      "fleet-executive-sprinter-3",
      "fleet-executive-sprinter-4",
    ],
    metaTitle: "Executive Sprinter - Mercedes Sprinter Group Transport",
    metaDescription:
      "Book the Executive Sprinter (Mercedes Sprinter) for groups and events. 12 passengers, 12 pieces of luggage, professional chauffeur.",
  },
];

export function getVehicle(slug: string): Vehicle | undefined {
  return fleet.find((v) => v.slug === slug);
}
