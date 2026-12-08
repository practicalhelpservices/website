import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = [
  "",
  "/mediation",
  "/family-mediation",
  "/neighbourhood-disputes",
  "/advocacy",
  "/tutoring",
  "/prices",
  "/about",
  "/contact",
  "/questions",
  "/accessibility",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${site.url}${route}` }));
}
