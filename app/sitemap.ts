import type { MetadataRoute } from "next";
import { categories, menuItems, slugify } from "@/lib/catalog";

const base = "https://www.azfoodcorner.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["", "/menu", "/faq", "/privacy", "/track-order"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.6,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${base}/category/${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const itemRoutes = menuItems
    .map((item) => {
      const category = categories.find((entry) => entry.id === item.categoryId);
      if (!category) return null;
      return {
        url: `${base}/menu/${category.slug}/${slugify(item.name)}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      };
    })
    .filter((value): value is NonNullable<typeof value> => Boolean(value));

  return [...staticRoutes, ...categoryRoutes, ...itemRoutes];
}
