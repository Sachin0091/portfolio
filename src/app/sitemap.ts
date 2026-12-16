import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/profile.jpg`],
    },
  ];
}
