import type { MetadataRoute } from "next";

// DRAFT: the site is up for Amanda to review, so search engines are told to
// stay out. At launch, switch this back to
//   rules: { userAgent: "*", allow: "/" },
//   sitemap: `${site.url}/sitemap.xml`,
// (importing site from "@/lib/site") and remove the robots line in app/layout.tsx.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
