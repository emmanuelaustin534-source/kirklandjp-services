import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { posts } from "@/data/posts";
import type { RelatedItem } from "@/components/sections/RelatedRow";

export function serviceItems(slugs?: string[]): RelatedItem[] {
  return services
    .filter((s) => !slugs || slugs.includes(s.slug))
    .map((s) => ({ href: `/services/${s.slug}`, title: s.title, description: s.summary, mediaId: s.photoId }));
}

export function vehicleItems(slugs?: string[]): RelatedItem[] {
  return fleet
    .filter((v) => !slugs || slugs.includes(v.slug))
    .map((v) => ({
      href: `/fleet/${v.slug}`,
      title: v.name,
      description: `${v.passengers} passengers · ${v.luggage} luggage`,
      mediaId: v.coverId,
    }));
}

export function airportItems(slugs?: string[]): RelatedItem[] {
  return airports
    .filter((a) => !slugs || slugs.includes(a.slug))
    .map((a) => ({ href: `/airports/${a.slug}`, title: `${a.name} (${a.code})`, mediaId: a.photoId }));
}

export const aboutItem: RelatedItem = {
  href: "/about",
  title: "About us",
  description: "Punctual, polished, professional.",
  mediaId: "about-1",
};

export const galleryItem: RelatedItem = {
  href: "/gallery",
  title: "Gallery",
  description: "Photos and reels from the road.",
  mediaId: "gallery-01",
};

export const reviewsItem: RelatedItem = {
  href: "/reviews",
  title: "Reviews",
  description: "What passengers say.",
  mediaId: "gallery-11",
};

export const bookItem: RelatedItem = {
  href: "/book",
  title: "Book your ride",
  description: "Book now or request a quote.",
  mediaId: "gallery-02",
};

export const contactItem: RelatedItem = {
  href: "/contact",
  title: "Contact",
  description: `Call ${site.phone.display} or send a message.`,
  mediaId: "gallery-10",
};

export const faqItem: RelatedItem = {
  href: "/faq",
  title: "FAQ",
  description: "Answers to common questions.",
  mediaId: "gallery-09",
};

export const blogItems: RelatedItem[] = site.features.blog
  ? [{ href: "/blog", title: "Blog", description: "Travel tips and guides.", mediaId: posts[0]?.mediaId ?? "gallery-04" }]
  : [];
