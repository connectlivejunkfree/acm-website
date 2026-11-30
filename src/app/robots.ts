import type { MetadataRoute } from "next";
import { reviewMode, site } from "@/lib/content";

// Previews block all crawlers. At approved launch (NEXT_PUBLIC_REVIEW_MODE=false) the site opens to search engines.
export default function robots(): MetadataRoute.Robots {
  if (reviewMode) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.siteUrl}/sitemap.xml` };
}
