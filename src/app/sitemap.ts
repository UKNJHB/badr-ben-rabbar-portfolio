import type { MetadataRoute } from "next";
import { projectSlugs } from "@/lib/data";
import { locales, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Locale homepages with hreflang alternates
  for (const locale of locales) {
    entries.push({
      url: `${siteUrl}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: `${siteUrl}/en`,
          fr: `${siteUrl}/fr`,
          "x-default": `${siteUrl}/en`,
        },
      },
    });
  }

  // Project case studies in both locales (resume PDFs intentionally excluded)
  for (const slug of projectSlugs) {
    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/projects/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            en: `${siteUrl}/en/projects/${slug}`,
            fr: `${siteUrl}/fr/projects/${slug}`,
            "x-default": `${siteUrl}/en/projects/${slug}`,
          },
        },
      });
    }
  }

  return entries;
}
