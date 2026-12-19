import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { services } from "@/data/services";
import { site } from "@/data/site";

export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
      description: s.summary,
    })),
  },
  {
    label: "Fleet",
    href: "/fleet",
    children: fleet.map((v) => ({
      label: v.name,
      href: `/fleet/${v.slug}`,
      description: `${v.model} · ${v.passengers} passengers`,
    })),
  },
  {
    label: "Airports",
    href: "/airports",
    children: airports.map((a) => ({
      label: `${a.name} (${a.code})`,
      href: `/airports/${a.slug}`,
    })),
  },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const quickLinks: NavChild[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Airports", href: "/airports" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  ...(site.features.blog ? [{ label: "Blog", href: "/blog" }] : []),
  { label: "Contact", href: "/contact" },
  { label: "Book Now", href: "/book" },
];

export const legalLinks: NavChild[] = [
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
