import type { MetadataRoute } from "next";
import { publishedProjects } from "@/content/portfolio";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED);
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1, images: [`${SITE_URL}/images/me.jpeg`] },
    ...publishedProjects.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}/`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
      images: [p.coverUrl.startsWith("http") ? p.coverUrl : `${SITE_URL}${p.coverUrl}`],
    })),
  ];
}
