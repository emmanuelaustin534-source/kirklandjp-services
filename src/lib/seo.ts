import type { Metadata } from "next";
import type { Faq } from "@/data/faqs";
import { media } from "@/data/media";
import type { Service } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

interface MetaInput {
  title: string;
  description: string;
  /** Path such as "/services/airport-transfers". Used for the canonical URL. */
  path: string;
  noIndex?: boolean;
}

/** Canonical URL, Open Graph and Twitter card for a page. Images come from opengraph-image files. */
export function buildMetadata({ title, description, path, noIndex = false }: MetaInput): Metadata {
  const url = absoluteUrl(path, site.url);
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

const businessRef = {
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  telephone: site.phone.e164,
  email: site.email,
};

export function localBusinessJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: absoluteUrl(media["og-default"].src, site.url),
    logo: absoluteUrl(media.logo.src, site.url),
    telephone: site.phone.e164,
    email: site.email,
    areaServed: { "@type": "State", name: site.region },
    sameAs: [site.social.facebook, site.social.instagram],
  };
}

export function serviceJsonLd(service: Service): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`, site.url),
    provider: businessRef,
    areaServed: { "@type": "State", name: site.region },
  };
}

export function faqJsonLd(items: Faq[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export interface Crumb {
  label: string;
  href?: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: absoluteUrl(crumb.href, site.url) } : {}),
    })),
  };
}

/** VideoObject for the brand film. */
export function brandFilmJsonLd(): Record<string, unknown> {
  const film = media["brand-film"];
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${site.name} brand film`,
    description: site.description,
    thumbnailUrl: absoluteUrl(media["brand-film-poster"].src, site.url),
    uploadDate: "2026-12-14", // OWNER_TO_CONFIRM: set to the real publish date of the film
    contentUrl: /^https?:\/\//i.test(film.src) ? film.src : absoluteUrl(film.src, site.url),
  };
}
