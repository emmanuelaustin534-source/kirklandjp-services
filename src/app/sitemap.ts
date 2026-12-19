import type { MetadataRoute } from "next";
import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { posts } from "@/data/posts";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "/",
    "/services",
    "/fleet",
    "/airports",
    "/about",
    "/gallery",
    "/reviews",
    "/faq",
    "/contact",
    "/book",
    "/privacy",
    "/terms",
    "/cancellation-policy",
  ];
  const paths = [
    ...staticPaths,
    ...services.map((s) => `/services/${s.slug}`),
    ...fleet.map((v) => `/fleet/${v.slug}`),
    ...airports.map((a) => `/airports/${a.slug}`),
    ...(site.features.blog ? ["/blog", ...posts.map((p) => `/blog/${p.slug}`)] : []),
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path, site.url),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
