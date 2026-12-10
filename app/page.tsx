import type { Metadata } from "next";
import { CategoryNav } from "@/components/category-nav";
import { HeroCarousel } from "@/components/hero-carousel";
import { MenuSection } from "@/components/menu-section";
import { ProductCard } from "@/components/product-card";
import { SearchField } from "@/components/search-field";
import { categoryForItem, featuredItems, menuSections } from "@/lib/catalog";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "AZ Food Corner — Order online",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const sections = menuSections();
  const bestSellers = featuredItems();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.name,
    image: site.logo,
    url: "https://www.azfoodcorner.com",
    telephone: site.phone,
    email: site.email,
    priceRange: "Rs. 399 – Rs. 3,850",
    servesCuisine: ["Pizza", "Fast Food", "Burgers", "Pasta"],
    openingHours: "Mo-Su 16:00-03:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "757-C Central Commercial Area, Gulshan-e-Johar",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: sections.map((section) => ({
        "@type": "MenuSection",
        name: section.category.name,
        hasMenuItem: section.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description || undefined,
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "PKR",
          },
        })),
      })),
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-page font-sans text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroCarousel />

      <CategoryNav sections={sections.map(({ category }) => ({ slug: category.slug, name: category.name }))} />

      <SearchField />

      <section className="mx-auto w-full max-w-[1220px] px-2 pt-3 sm:px-4 md:px-6">
        <header className="mb-4">
          <h1 className="display-title text-[19px] leading-none text-ink sm:text-[26px] lg:text-[30px]">
            Signature Best Sellers
          </h1>
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-soft sm:text-[10px] lg:text-xs">
            Top recommendations from {site.name}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {bestSellers.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              categorySlug={categoryForItem(item)?.slug ?? "deal"}
            />
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1220px] px-2 pb-4 pt-6 sm:px-4 md:px-6 lg:pb-8">
        <div className="flex flex-col">
          {sections.map(({ category, items }) => (
            <MenuSection key={category.id} category={category} items={items} />
          ))}
        </div>
      </div>

      <p className="mx-auto mb-6 w-full max-w-[1220px] px-4 text-center text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        Open daily {site.hours} · {site.phone} · All prices in PKR
      </p>
    </div>
  );
}
