import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SearchField } from "@/components/search-field";
import { categories, categoryForItem, searchItems, slugify } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the AZ Food Corner menu.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = searchItems(query);

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1220px] px-3 pb-12 pt-6 sm:px-6">
        <h1 className="display-title text-[24px] leading-none sm:text-[28px]">Search the menu</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Find your favourite deals, pizzas, burgers and drinks.
        </p>

        <div className="mt-4 -mx-4">
          <SearchField defaultValue={query} />
        </div>

        {query ? (
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
          </p>
        ) : null}

        {query && results.length ? (
          <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {results.map((item) => {
              const category = categoryForItem(item);
              return (
                <ProductCard
                  key={item.id}
                  item={item}
                  categorySlug={category?.slug ?? slugify("deal")}
                  variant="plain"
                />
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-card px-6 py-12 text-center">
            <p className="font-display text-base font-bold">
              {query ? "Nothing matched that search" : "Start typing to see dishes"}
            </p>
            <p className="mx-auto mt-1 max-w-md text-sm text-ink-soft">
              {query
                ? "Try a different keyword, or jump straight into one of our menu sections below."
                : "Search by dish name, ingredient or category — for example “zinger”, “pizza” or “deal”."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {categories
                .filter((category) => category.slug !== "roll")
                .map((category) => (
                  <Link
                    key={category.id}
                    href={`/category/${category.slug}`}
                    className="rounded-full border border-line bg-page px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-brand hover:text-brand"
                  >
                    {category.name}
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
