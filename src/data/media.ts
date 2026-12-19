/**
 * THE ONE FILE FOR ALL MEDIA.
 *
 * Every photo and video on the website is defined here. Components never hardcode a file path.
 * - `src` can be a local path (for example     "/videos/hero.mp4",) or a full external URL
 *   (for example "https://res.cloudinary.com/.../hero.mp4").
 * - If a file is missing, the site shows a stylish placeholder instead, so it always looks finished.
 * - Open http://localhost:3000/dev/media while running "npm run dev" to see which files are
 *   Found or Missing.
 */

export type MediaType = "image" | "video";

export interface MediaSlot {
  id: string;
  type: MediaType;
  /** Local path (starts with "/") or a full external URL. */
  src: string;
  /** Optional smaller video for phones (video slots only). */
  mobileSrc?: string;
  /** Optional WebM version (video slots only). MP4 (H.264) is always the main source. */
  webmSrc?: string;
  /** Poster image shown immediately and used when motion is reduced. */
  poster?: string;
  /** Alt text (images) or accessible description (videos). */
  alt: string;
  /** Text shown on the placeholder, for example "Video placeholder: hero.mp4". */
  label: string;
  /** Short note about what to film or photograph. */
  direction: string;
  /** Where this slot appears on the website. */
  usedIn: string;
  /** Recommended size for the file. */
  size: string;
  /** Optional captions file (WebVTT) for videos with sound. */
  captions?: string;
}

function fileName(path: string): string {
  const clean = path.split("?")[0] ?? path;
  return clean.split("/").pop() ?? clean;
}

function image(
  id: string,
  src: string,
  alt: string,
  direction: string,
  usedIn: string,
  size = "2400 px wide, JPG or WebP, under 400 KB",
): MediaSlot {
  return {
    id,
    type: "image",
    src,
    alt,
    label: `Photo placeholder: ${fileName(src)}`,
    direction,
    usedIn,
    size,
  };
}
/** Gives a photo slot a separate portrait picture for phones. The desktop picture stays as the main one. */
function withMobile(slot: MediaSlot, mobileSrc: string): MediaSlot {
  return { ...slot, mobileSrc };
}

function video(
  id: string,
  src: string,
  poster: string,
  alt: string,
  direction: string,
  usedIn: string,
  size = "1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB",
  extra: Partial<MediaSlot> = {},
): MediaSlot {
  return {
    id,
    type: "video",
    src,
    poster,
    alt,
    label: `Video placeholder: ${fileName(src)}`,
    direction,
    usedIn,
    size,
    ...extra,
  };
}

export const media = {
  // ---------------------------------------------------------------- HERO
  hero: video(
    "hero",
    "/videos/hero.mp4",
    "/images/hero-poster.jpg",
    "A black luxury sedan glides through the city at dusk",
    "Black sedan at dusk, a chauffeur opening a door, city lights, an airport arrival. Seamless loop.",
    "Home page: full-screen hero background",
    "1920x1080 MP4 (H.264), no audio, 8 to 15 seconds, seamless loop, under 10 MB",
    { mobileSrc: "/videos/hero-mobile.mp4" },
  ),
  "hero-slide-1": image(
    "hero-slide-1",
    "/images/hero-slide-1.jpg",
    "A black luxury sedan at dusk",
    "Black sedan or SUV at dusk with city lights.",
    "Home page: hero slideshow, picture 1 (computers and tablets)",
    "2400x1350 JPG, landscape, under 400 KB",
  ),
  "hero-slide-2": image(
    "hero-slide-2",
    "/images/hero-slide-2.jpg",
    "A chauffeur opening a rear door",
    "Chauffeur in a suit opening the rear door.",
    "Home page: hero slideshow, picture 2 (computers and tablets)",
    "2400x1350 JPG, landscape, under 400 KB",
  ),
  "hero-slide-3": image(
    "hero-slide-3",
    "/images/hero-slide-3.jpg",
    "An airport arrival at night",
    "Airport terminal arrival at dusk or night.",
    "Home page: hero slideshow, picture 3 (computers and tablets)",
    "2400x1350 JPG, landscape, under 400 KB",
  ),
  "hero-slide-4": image(
    "hero-slide-4",
    "/images/hero-slide-4.jpg",
    "City lights through a car window",
    "City lights from the back seat.",
    "Home page: hero slideshow, picture 4 (computers and tablets)",
    "2400x1350 JPG, landscape, under 400 KB",
  ),
  "hero-poster": image(
    "hero-poster",
    "/images/hero-poster.jpg",
    "A black luxury sedan at dusk",
    "A still from the hero video. Dark, calm, cinematic.",
    "Home page hero poster (loads first), social preview fallback",
    "2400x1350 JPG, under 300 KB",
  ),

  // ---------------------------------------------------------------- HOW IT WORKS
  "journey-book": video(
    "journey-book",
    "/videos/journey-book.mp4",
    "/images/journey-book.jpg",
    "A traveler books a ride on a phone",
    "Hands on a phone choosing a ride, soft light.",
    "Home page: How It Works, step 1",
    "1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB",
  ),
  "journey-confirm": video(
    "journey-confirm",
    "/videos/journey-confirm.mp4",
    "/images/journey-confirm.jpg",
    "A confirmation appears on a phone screen",
    "A phone showing a confirmed ride, or a calm moment before the trip.",
    "Home page: How It Works, step 2",
    "1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB",
  ),
  "journey-chauffeur": video(
    "journey-chauffeur",
    "/videos/journey-chauffeur.mp4",
    "/images/journey-chauffeur.jpg",
    "A chauffeur greets a guest beside a black car",
    "Chauffeur in a suit greeting a guest and opening the door.",
    "Home page: How It Works, step 3",
    "1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB",
  ),

  // ---------------------------------------------------------------- BANDS AND FILM
  "experience-band": video(
    "experience-band",
    "/videos/experience-band.mp4",
    "/images/experience-band.jpg",
    "City lights seen through a car window at night",
    "City lights through a car window, slow and cinematic.",
    "Home page: cinematic video band",
    "1920x1080 MP4 (H.264), no audio, 10 to 15 seconds, loop, under 10 MB",
  ),
  "brand-film": video(
    "brand-film",
    "/videos/brand-film.mp4",
    "/images/brand-film-poster.jpg",
    "Kirkland JP Limo Services brand film",
    "The brand film. Keeps its audio. 30 to 90 seconds.",
    "Home page lightbox, About page, VideoObject schema",
    "1920x1080 MP4 (H.264) WITH audio, 30 to 90 seconds, under 20 MB",
    { captions: "/captions/brand-film.en.vtt" },
  ),
  "brand-film-poster": image(
    "brand-film-poster",
    "/images/brand-film-poster.jpg",
    "Kirkland JP Limo Services brand film",
    "A strong still from the brand film.",
    "Brand film poster (About page, lightbox)",
    "2400x1350 JPG, under 300 KB",
  ),
  "cta-band": video(
    "cta-band",
    "/videos/cta-band.mp4",
    "/images/cta-band.jpg",
    "A black car pulls away into the evening",
    "A calm closing shot: car leaving at dusk or a door closing.",
    "Final call to action background (every page)",
    "1920x1080 MP4 (H.264), no audio, 8 to 12 seconds, loop, under 8 MB",
    { mobileSrc: "/videos/cta-band-mobile.mp4" },
  ),
  "testimonial-poster": image(
    "testimonial-poster",
    "/images/testimonial-poster.jpg",
    "A client shares their experience",
    "A still from the optional video testimonial, or a portrait of the client.",
    "Home page and Reviews page: video testimonial poster",
    "1600x900 JPG, under 250 KB",
  ),
  "testimonial-video": video(
    "testimonial-video",
    "/videos/testimonial.mp4",
    "/images/testimonial-poster.jpg",
    "A client shares their experience",
    "Optional short client testimonial. Plays in a lightbox with sound.",
    "Home page and Reviews page: optional video testimonial",
    "1280x720 MP4 (H.264) WITH audio, 15 to 40 seconds, under 8 MB",
  ),

  // ---------------------------------------------------------------- SERVICES (video + photo)
  "service-airport-transfers": video(
    "service-airport-transfers",
    "/videos/service-airport-transfers.mp4",
    "/images/service-airport-transfers.jpg",
    "A traveler with luggage at an airport",
    "Traveler with luggage at the airport curb, car waiting.",
    "Services: Airport Transfers (hover preview, page hero)",
  ),
  "service-corporate-travel": video(
    "service-corporate-travel",
    "/videos/service-corporate-travel.mp4",
    "/images/service-corporate-travel.jpg",
    "A business passenger works in the back seat",
    "Business passenger on a call or working in the back seat.",
    "Services: Corporate Travel (hover preview, page hero)",
  ),
  "service-private-chauffeur": video(
    "service-private-chauffeur",
    "/videos/service-private-chauffeur.mp4",
    "/images/service-private-chauffeur.jpg",
    "A chauffeur opens the car door for a guest",
    "Chauffeur opening the car door for a guest outside a building.",
    "Services: Private Chauffeur (hover preview, page hero)",
  ),
  "service-events": video(
    "service-events",
    "/videos/service-events.mp4",
    "/images/service-events.jpg",
    "A formal arrival at an evening event",
    "Formal arrival: wedding, gala or a night out.",
    "Services: Events and Special Occasions (hover preview, page hero)",
  ),
  "service-airport-transfers-photo": image(
    "service-airport-transfers-photo",
    "/images/service-airport-transfers.jpg",
    "A traveler with luggage at an airport",
    "Traveler with luggage at an airport.",
    "Services: Airport Transfers card and poster",
  ),
  "service-corporate-travel-photo": image(
    "service-corporate-travel-photo",
    "/images/service-corporate-travel.jpg",
    "A business passenger working in the back seat of a luxury car",
    "Business passenger working or on a call in the back seat.",
    "Services: Corporate Travel card and poster",
  ),
  "service-private-chauffeur-photo": image(
    "service-private-chauffeur-photo",
    "/images/service-private-chauffeur.jpg",
    "A chauffeur opening the car door for a guest",
    "Chauffeur opening the car door for a guest outside a building.",
    "Services: Private Chauffeur card and poster",
  ),
  "service-events-photo": image(
    "service-events-photo",
    "/images/service-events.jpg",
    "A formal arrival at an evening event",
    "Formal arrival: wedding, gala or a night out.",
    "Services: Events and Special Occasions card and poster",
  ),

  // ---------------------------------------------------------------- FLEET
  "fleet-premium-sedan": video(
    "fleet-premium-sedan",
    "/videos/fleet-premium-sedan.mp4",
    "/images/fleet-premium-sedan-cover.jpg",
    "Premium Sedan driving at dusk",
    "Sedan driving or turning at dusk. Mercedes E-Class.",
    "Fleet: Premium Sedan (hover preview, page hero)",
  ),
  "fleet-luxury-suv": video(
    "fleet-luxury-suv",
    "/videos/fleet-luxury-suv.mp4",
    "/images/fleet-luxury-suv-cover.jpg",
    "Luxury SUV driving at dusk",
    "SUV driving or arriving at dusk.",
    "Fleet: Luxury SUV (hover preview, page hero)",
  ),

  "fleet-premium-sedan-cover": image(
    "fleet-premium-sedan-cover",
    "/images/fleet-premium-sedan-cover.jpg",
    "Premium Sedan, Mercedes E-Class, front three-quarter view",
    "Vehicle from the front three-quarter angle, dark or dusk lighting.",
    "Fleet: Premium Sedan cover (cards, page hero poster)",
  ),
  "fleet-premium-sedan-1": image(
    "fleet-premium-sedan-1",
    "/images/fleet-premium-sedan-1.jpg",
    "Premium Sedan side view",
    "Side view.",
    "Fleet: Premium Sedan gallery",
  ),
  "fleet-premium-sedan-2": image(
    "fleet-premium-sedan-2",
    "/images/fleet-premium-sedan-2.jpg",
    "Premium Sedan interior",
    "Interior, rear seats.",
    "Fleet: Premium Sedan gallery",
  ),
  "fleet-premium-sedan-3": image(
    "fleet-premium-sedan-3",
    "/images/fleet-premium-sedan-3.jpg",
    "Premium Sedan wheel and grille detail",
    "Detail shot: wheel or grille.",
    "Fleet: Premium Sedan gallery",
  ),
  "fleet-premium-sedan-4": image(
    "fleet-premium-sedan-4",
    "/images/fleet-premium-sedan-4.jpg",
    "Premium Sedan luggage space",
    "Luggage loading or trunk space.",
    "Fleet: Premium Sedan gallery",
  ),

  "fleet-luxury-suv-cover": image(
    "fleet-luxury-suv-cover",
    "/images/fleet-luxury-suv-cover.jpg",
    "Luxury SUV, front three-quarter view",
    "Vehicle from the front three-quarter angle, dark or dusk lighting.",
    "Fleet: Luxury SUV cover (cards, page hero poster)",
  ),
  "fleet-luxury-suv-1": image(
    "fleet-luxury-suv-1",
    "/images/fleet-luxury-suv-1.jpg",
    "Luxury SUV side view",
    "Side view.",
    "Fleet: Luxury SUV gallery",
  ),
  "fleet-luxury-suv-2": image(
    "fleet-luxury-suv-2",
    "/images/fleet-luxury-suv-2.jpg",
    "Luxury SUV interior",
    "Interior, seating rows.",
    "Fleet: Luxury SUV gallery",
  ),
  "fleet-luxury-suv-3": image(
    "fleet-luxury-suv-3",
    "/images/fleet-luxury-suv-3.jpg",
    "Luxury SUV wheel and grille detail",
    "Detail shot: wheel or grille.",
    "Fleet: Luxury SUV gallery",
  ),
  "fleet-luxury-suv-4": image(
    "fleet-luxury-suv-4",
    "/images/fleet-luxury-suv-4.jpg",
    "Luxury SUV rear cargo space",
    "Luggage space or family loading.",
    "Fleet: Luxury SUV gallery",
  ),

  "fleet-executive-sprinter-cover": image(
    "fleet-executive-sprinter-cover",
    "/images/fleet-executive-sprinter-cover.jpg",
    "Executive Sprinter, Mercedes Sprinter, front three-quarter view",
    "Vehicle from the front three-quarter angle, dark or dusk lighting.",
    "Fleet: Executive Sprinter cover (cards, page hero poster)",
  ),

  // ---------------------------------------------------------------- AIRPORTS
  "airport-ambient": video(
    "airport-ambient",
    "/videos/airport-ambient.mp4",
    "/images/airport-ambient.jpg",
    "An airport terminal at dusk",
    "Optional default airport clip: terminal at dusk, lights, traffic. Used on any airport card without its own clip.",
    "Airports grid hover preview, airport pages hero",
    "1920x1080 MP4 (H.264), no audio, 6 to 10 seconds, under 8 MB",
  ),
  "airport-lax": image(
    "airport-lax",
    "/images/airport-lax.jpg",
    "Los Angeles International Airport (LAX) at dusk",
    "The LAX sign or terminal at dusk or evening.",
    "Airports grid, LAX page",
  ),
  "airport-vny": image(
    "airport-vny",
    "/images/airport-vny.jpg",
    "Van Nuys Airport (VNY) private aviation terminal",
    "The Van Nuys private-aviation terminal.",
    "Airports grid, VNY page",
  ),
  "airport-sna": image(
    "airport-sna",
    "/images/airport-sna.jpg",
    "John Wayne Airport (SNA) terminal at dusk",
    "The John Wayne terminal at dusk.",
    "Airports grid, SNA page",
  ),
  "airport-lgb": image(
    "airport-lgb",
    "/images/airport-lgb.jpg",
    "Long Beach Airport (LGB) terminal",
    "The Long Beach terminal or sign, evening light.",
    "Airports grid, LGB page",
  ),
  "airport-bur": image(
    "airport-bur",
    "/images/airport-bur.jpg",
    "Hollywood Burbank Airport (BUR) terminal",
    "The Hollywood Burbank terminal or sign, evening light.",
    "Airports grid, BUR page",
  ),
  "airport-san": image(
    "airport-san",
    "/images/airport-san.jpg",
    "San Diego International Airport (SAN) terminal",
    "The San Diego terminal or skyline approach, dusk.",
    "Airports grid, SAN page",
  ),
  "airport-psp": image(
    "airport-psp",
    "/images/airport-psp.jpg",
    "Palm Springs International Airport (PSP) terminal",
    "The Palm Springs terminal with mountains, golden hour or dusk.",
    "Airports grid, PSP page",
  ),
  "airport-ont": image(
    "airport-ont",
    "/images/airport-ont.jpg",
    "Ontario International Airport (ONT) terminal",
    "The Ontario terminal or sign, evening light.",
    "Airports grid, ONT page",
  ),

  // ---------------------------------------------------------------- ABOUT
  "about-1": image(
    "about-1",
    "/images/about-1.jpg",
    "A chauffeur in a suit stands beside a black car",
    "Chauffeur in a suit beside the vehicle.",
    "About page",
  ),
  "about-2": image(
    "about-2",
    "/images/about-2.jpg",
    "Luggage being loaded into a luxury vehicle",
    "Luggage loading.",
    "About page",
  ),
  "about-3": image(
    "about-3",
    "/images/about-3.jpg",
    "City lights through a car window",
    "City lights through a car window.",
    "About page",
  ),

  // ---------------------------------------------------------------- REELS
  "reel-1": video(
    "reel-1",
    "/videos/reel-1.mp4",
    "/images/reel-1.jpg",
    "Short reel: a door opening for a guest",
    "Short vertical or square reel, 5 to 10 seconds.",
    "Gallery preview and Gallery page (Videos)",
    "1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB",
  ),
  "reel-2": video(
    "reel-2",
    "/videos/reel-2.mp4",
    "/images/reel-2.jpg",
    "Short reel: luggage loading",
    "Short vertical or square reel, 5 to 10 seconds.",
    "Gallery page (Videos)",
    "1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB",
  ),
  "reel-3": video(
    "reel-3",
    "/videos/reel-3.mp4",
    "/images/reel-3.jpg",
    "Short reel: city lights from the back seat",
    "Short vertical or square reel, 5 to 10 seconds.",
    "Gallery preview and Gallery page (Videos)",
    "1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB",
  ),
  "reel-4": video(
    "reel-4",
    "/videos/reel-4.mp4",
    "/images/reel-4.jpg",
    "Short reel: airport arrival",
    "Short vertical or square reel, 5 to 10 seconds.",
    "Gallery page (Videos)",
    "1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB",
  ),

  // ---------------------------------------------------------------- GALLERY PHOTOS
  "gallery-01": image(
    "gallery-01",
    "/images/gallery-01.jpg",
    "A black luxury sedan at dusk",
    "Fleet hero shot at dusk.",
    "Gallery",
  ),
  "gallery-02": image(
    "gallery-02",
    "/images/gallery-02.jpg",
    "A chauffeur opening a rear door",
    "A door opening.",
    "Gallery",
  ),
  "gallery-03": image(
    "gallery-03",
    "/images/gallery-03.jpg",
    "Luggage loaded into the trunk",
    "Luggage loading.",
    "Gallery",
  ),
  "gallery-04": image(
    "gallery-04",
    "/images/gallery-04.jpg",
    "An airport arrival at night",
    "Airport arrival.",
    "Gallery",
  ),
  "gallery-05": image(
    "gallery-05",
    "/images/gallery-05.jpg",
    "City lights through a car window",
    "City lights through a car window.",
    "Gallery",
  ),
  "gallery-06": image(
    "gallery-06",
    "/images/gallery-06.jpg",
    "Luxury SUV outside a hotel",
    "SUV at a hotel entrance.",
    "Gallery",
  ),
  "gallery-07": image(
    "gallery-07",
    "/images/gallery-07.jpg",
    "A luxury vehicle at an event",
    "Arrival at an event.",
    "Gallery",
  ),
  "gallery-08": image(
    "gallery-08",
    "/images/gallery-08.jpg",
    "A formal evening arrival",
    "Gala or wedding arrival.",
    "Gallery",
  ),
  "gallery-09": image(
    "gallery-09",
    "/images/gallery-09.jpg",
    "Interior of a premium sedan",
    "Interior detail.",
    "Gallery",
  ),
  "gallery-10": image(
    "gallery-10",
    "/images/gallery-10.jpg",
    "A terminal curb at dusk",
    "Terminal curb at dusk.",
    "Gallery",
  ),
  "gallery-11": image(
    "gallery-11",
    "/images/gallery-11.jpg",
    "A chauffeur in a suit",
    "Chauffeur portrait.",
    "Gallery",
  ),
  "gallery-12": image(
    "gallery-12",
    "/images/gallery-12.jpg",
    "Wheel and grille detail",
    "Detail shot.",
    "Gallery",
  ),

  // ---------------------------------------------------------------- SOCIAL + LOGO
  "og-default": image(
    "og-default",
    "/images/og-default.jpg",
    "Kirkland JP Limo Services luxury chauffeur",
    "A strong wide image for link previews.",
    "Open Graph and Twitter default image",
    "1200x630 JPG, under 200 KB",
  ),
  logo: image(
    "logo",
    "/images/logo.png",
    "Kirkland JP Limo Services logo",
    "Wordmark (Kirkland JP Limo Services) for the top menu, on a transparent background.",
    "Navbar and mobile menu",
    "About 1000 px wide PNG, transparent background",
  ),
  "logo-full": image(
    "logo-full",
    "/images/logo-full.png",
    "Kirkland JP Limo Services logo with car, city skyline and tagline",
    "Full logo with the car emblem and tagline, on a transparent background.",
    "Footer",
    "About 900 px wide PNG, transparent background",
  ),
  "logo-light": image(
    "logo-light",
    "/images/logo-light.svg",
    "Kirkland JP Limo Services logo (light version)",
    "Ivory version of the logo. A text wordmark ships by default.",
    "Alternate logo for light surfaces and print",
    "SVG preferred, transparent background",
  ),
} satisfies Record<string, MediaSlot>;

export type MediaId = keyof typeof media;

export function getMedia(id: MediaId): MediaSlot {
  return media[id];
}

export const mediaList: MediaSlot[] = Object.values(media);

/** Every distinct file the site expects, including posters that are not slots themselves. */
export function expectedFiles(): {
  path: string;
  kind: MediaType;
  slotId: string;
  slot: MediaSlot;
}[] {
  const seen = new Set<string>();
  const out: { path: string; kind: MediaType; slotId: string; slot: MediaSlot }[] = [];
  const add = (path: string | undefined, kind: MediaType, slot: MediaSlot) => {
    if (!path || seen.has(path)) return;
    seen.add(path);
    out.push({ path, kind, slotId: slot.id, slot });
  };
  for (const slot of mediaList) {
    add(slot.src, slot.type, slot);
    add(slot.mobileSrc, slot.type, slot);
    add(slot.webmSrc, "video", slot);
    add(slot.poster, "image", slot);
  }
  return out;
}

export function isExternal(path: string): boolean {
  return /^https?:\/\//i.test(path);
}
