import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${profile.siteUrl}/setup`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
