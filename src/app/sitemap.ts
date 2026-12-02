import type { MetadataRoute } from "next";
import { LIMA_CONFIG } from "@/data/content";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: siteUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...LIMA_CONFIG.services.map((s) => ({
      url: siteUrl(`/services/${s.id}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: siteUrl("/privacy"), lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
