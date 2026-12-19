/**
 * Central site settings. Change the phone, email, booking link and social links HERE only.
 * Items marked OWNER_TO_CONFIRM were written by the developer (not taken from the client's
 * current website) and must be approved by the client.
 */

const DEFAULT_BOOKING_URL = "https://customer.moovs.app/kirkkland-jp-services/new/info";
const DEFAULT_SITE_URL = "http://localhost:3000";

export const site = {
  name: "Kirkland JP Limo Services",
  tagline: "Elevate Every Arrival Across Southern California.",
  description:
    "Premium airport transfers and private chauffeur service across California. Professional drivers, luxury vehicles and dependable service for every ride.",
  heroText:
    "Kirkland JP Limo Services delivers bespoke black-car transfers, hourly charters, and private chauffeuring tailored to discerning travelers. With a curated fleet of executive sedans and luxury SUVs, our poised, attentive chauffeurs ensure seamless, punctual passage, whether moving between major airports or remaining at your disposal for the day, turning travel time into a quiet sanctuary.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || DEFAULT_BOOKING_URL,
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
  phone: {
    display: "(818) 212-1071",
    href: "tel:+18182121071",
    e164: "+18182121071",
  },
  email: "kirklandjpservices@gmail.com",
  social: {
    facebook: "https://www.facebook.com/people/Kirkland-JP-Services/61588852533265/",
    instagram: "https://www.instagram.com/kirklandjpservices",
  },
  serviceArea: "Serving all of California with routes to and from major airports statewide.",
  region: "California",
  /** Switch the whole blog on or off with this one flag. */
  features: {
    blog: true,
  },
  contactIntro: {
    headline: "Have questions? Get in touch!",
    text: "Professional chauffeur transportation across California with trusted airport routes statewide. Contact us for airport transfers, private travel, and personalized transportation solutions.",
  },
  closingCta: {
    headline: "Ready to Ride in Comfort?",
    text: "Book your luxury transfer today.",
  },
} as const;

export const bookingIsExternal = true;

/** Social links as a list for footer and contact page. */
export const socialLinks = [
  { id: "facebook", label: "Facebook", href: site.social.facebook },
  { id: "instagram", label: "Instagram", href: site.social.instagram },
] as const;
