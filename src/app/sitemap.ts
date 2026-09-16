import type { MetadataRoute } from "next";

// public/robots.txt advertises https://murmur.denvermilleriii.com/sitemap.xml,
// so emit one here. Keep the host in sync with metadataBase in layout.tsx.
const SITE_URL = "https://murmur.denvermilleriii.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/changelog`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];
}
