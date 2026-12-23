import type { MetadataRoute } from "next";
import { SITE_URL } from "./content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/cfb/`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/gestion/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/autres/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/news/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/news/assessment/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/news/protection/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/news/securisation/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];
}
