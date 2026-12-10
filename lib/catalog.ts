import raw from "@/data/catalog.json";
import type { Catalog, Category, MenuItem } from "@/lib/types";

const catalog = raw as Catalog;

export const categories: Category[] = catalog.categories;
export const menuItems: MenuItem[] = catalog.items;

export function itemsForCategory(slug: string): MenuItem[] {
  const category = categories.find((c) => c.slug === slug);
  if (!category) return [];
  return menuItems.filter((item) => item.categoryId === category.id);
}

export function categoryForItem(item: MenuItem): Category | undefined {
  return categories.find((c) => c.id === item.categoryId);
}

export function featuredItems(): MenuItem[] {
  return menuItems.filter((item) => item.featured);
}

export function getItem(categorySlug: string, itemSlug: string): MenuItem | undefined {
  const category = categories.find((c) => c.slug === categorySlug);
  if (!category) return undefined;
  return itemsForCategory(categorySlug).find((item) => slugify(item.name) === itemSlug);
}

export function searchItems(query: string): MenuItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return menuItems.filter((item) => {
    const category = categoryForItem(item);
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (category?.name.toLowerCase().includes(q) ?? false)
    );
  });
}

/** Sections shown on the interactive menu, ordered by category sort order. */
export function menuSections() {
  return categories
    .map((category) => ({ category, items: itemsForCategory(category.slug) }))
    .filter((section) => section.items.length > 0);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatPrice(value: number): string {
  return `Rs. ${value.toLocaleString("en-PK")}`;
}

/**
 * Build a Cloudinary delivery URL with a bounded, auto-format rendition.
 * The upstream storefront serves the same assets through this account.
 */
export function image(src: string, width: number, height: number): string {
  if (!src.includes("/image/upload/")) return src;
  return src.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width},h_${height},c_limit/`);
}
