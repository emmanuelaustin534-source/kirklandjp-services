import type { MediaId } from "@/data/media";

export type AirportSlug = "lax" | "vny" | "sna" | "lgb" | "bur" | "san" | "psp" | "ont";

export interface Airport {
  slug: AirportSlug;
  code: string;
  /** Full name from the client's site (typos fixed). */
  name: string;
  city: string;
  photoId: MediaId;
  /** Unique SEO title and description for local SEO. OWNER_TO_CONFIRM */
  metaTitle: string;
  metaDescription: string;
  intro: string; // OWNER_TO_CONFIRM
  /** Popular destinations. OWNER_TO_CONFIRM */
  destinations: string[];
  /** Nearby airports (slugs). */
  neighbours: AirportSlug[];
}

export const airportsHeading = {
  title: "Airports We Serve",
  text: "Reliable airport transportation to major California airports with punctual pickups and stress-free service.",
};

/** Generic and cautious on purpose: no invented terminal rules. OWNER_TO_CONFIRM */
export const airportPickupSteps = [
  "Share your flight details when you book.",
  "Your chauffeur confirms the meeting point with you before your arrival.",
  "Meet your chauffeur, load your bags and relax for the ride.",
];

export const airports: Airport[] = [
  {
    slug: "lax",
    code: "LAX",
    name: "Los Angeles International Airport",
    city: "Los Angeles",
    photoId: "airport-lax",
    metaTitle: "LAX Airport Transfers - Chauffeur Service Los Angeles",
    metaDescription:
      "Private chauffeur transfers to and from Los Angeles International Airport (LAX). Punctual pickups, professional drivers and luxury vehicles.",
    intro:
      "Travel to and from Los Angeles International Airport (LAX) with a private chauffeur. We handle the drive so you can arrive calm and on time.",
    destinations: ["Beverly Hills", "Santa Monica", "Downtown Los Angeles", "Hollywood"],
    neighbours: ["vny", "bur", "lgb", "sna"],
  },
  {
    slug: "vny",
    code: "VNY",
    name: "Van Nuys Airport",
    city: "Van Nuys",
    photoId: "airport-vny",
    metaTitle: "Van Nuys Airport (VNY) Chauffeur Transfers",
    metaDescription:
      "Private chauffeur transfers to and from Van Nuys Airport (VNY). Discreet, punctual and professional ground transportation.",
    intro:
      "Van Nuys Airport (VNY) calls for a smooth, discreet ground transfer. Your chauffeur keeps the journey simple from the curb to your destination.",
    destinations: ["Sherman Oaks", "Encino", "Beverly Hills", "Downtown Los Angeles"],
    neighbours: ["bur", "lax"],
  },
  {
    slug: "sna",
    code: "SNA",
    name: "John Wayne Airport",
    city: "Orange County",
    photoId: "airport-sna",
    metaTitle: "John Wayne Airport (SNA) Chauffeur Transfers - Orange County",
    metaDescription:
      "Private chauffeur transfers to and from John Wayne Airport (SNA) in Orange County. Reliable pickups and premium vehicles.",
    intro:
      "Arrive in Orange County with ease. We offer private transfers to and from John Wayne Airport (SNA) with professional drivers and premium vehicles.",
    destinations: ["Newport Beach", "Irvine", "Anaheim", "Laguna Beach"],
    neighbours: ["lgb", "lax", "san"],
  },
  {
    slug: "lgb",
    code: "LGB",
    name: "Long Beach Airport",
    city: "Long Beach",
    photoId: "airport-lgb",
    metaTitle: "Long Beach Airport (LGB) Chauffeur Transfers",
    metaDescription:
      "Private chauffeur transfers to and from Long Beach Airport (LGB). Punctual, comfortable and stress-free ground transportation.",
    intro:
      "Long Beach Airport (LGB) is a relaxed place to start a trip. Add a private chauffeur and the rest of the journey stays just as easy.",
    destinations: ["Long Beach", "Orange County", "Downtown Los Angeles", "Huntington Beach"],
    neighbours: ["sna", "lax"],
  },
  {
    slug: "bur",
    code: "BUR",
    name: "Hollywood Burbank Airport",
    city: "Burbank",
    photoId: "airport-bur",
    metaTitle: "Hollywood Burbank Airport (BUR) Chauffeur Transfers",
    metaDescription:
      "Private chauffeur transfers to and from Hollywood Burbank Airport (BUR). Professional drivers, luxury vehicles and punctual pickups.",
    intro:
      "Hollywood Burbank Airport (BUR) puts you close to the studios and the city. Travel with a private chauffeur and arrive composed.",
    destinations: ["Hollywood", "Glendale", "Pasadena", "Downtown Los Angeles"],
    neighbours: ["vny", "lax"],
  },
  {
    slug: "san",
    code: "SAN",
    name: "San Diego International Airport",
    city: "San Diego",
    photoId: "airport-san",
    metaTitle: "San Diego Airport (SAN) Chauffeur Transfers",
    metaDescription:
      "Private chauffeur transfers to and from San Diego International Airport (SAN). Reliable pickups, professional drivers and premium comfort.",
    intro:
      "Begin your San Diego visit in comfort. We provide private transfers to and from San Diego International Airport (SAN) with a professional chauffeur.",
    destinations: ["Downtown San Diego", "La Jolla", "Coronado", "Carlsbad"],
    neighbours: ["sna", "lgb"],
  },
  {
    slug: "psp",
    code: "PSP",
    name: "Palm Springs International Airport",
    city: "Palm Springs",
    photoId: "airport-psp",
    metaTitle: "Palm Springs Airport (PSP) Chauffeur Transfers",
    metaDescription:
      "Private chauffeur transfers to and from Palm Springs International Airport (PSP). Punctual pickups and premium vehicles across the desert.",
    intro:
      "Palm Springs International Airport (PSP) is your gateway to the desert. A private chauffeur makes the arrival easy, whatever the occasion.",
    destinations: ["Palm Springs", "Palm Desert", "Indian Wells", "La Quinta"],
    neighbours: ["sna", "lax", "san"],
  },
  {
    slug: "ont",
    code: "ONT",
    name: "Ontario International Airport",
    city: "Ontario",
    photoId: "airport-ont",
    metaTitle: "Ontario Airport (ONT) Chauffeur Transfers - Inland Empire",
    metaDescription:
      "Private chauffeur transfers to and from Ontario International Airport (ONT). Punctual pickups, professional drivers and luxury vehicles.",
    intro:
      "Travel to and from Ontario International Airport (ONT) with a private chauffeur. We handle the drive so you can arrive calm and on time.", // OWNER_TO_CONFIRM
    destinations: ["Rancho Cucamonga", "Riverside", "Pomona", "Downtown Los Angeles"], // OWNER_TO_CONFIRM
    neighbours: ["lax", "sna", "lgb"],
  },
];

export function getAirport(slug: string): Airport | undefined {
  return airports.find((a) => a.slug === slug);
}
