import type { MetadataRoute } from "next";
import { situs } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design-system"] },
    sitemap: `${situs.url}/sitemap.xml`,
    host: situs.url,
  };
}
