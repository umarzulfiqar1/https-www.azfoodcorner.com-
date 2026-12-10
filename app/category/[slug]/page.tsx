import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { categoryForItem, categories, image as cdnImage, itemsForCategory } from "@/lib/catalog";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((entry) => entry.slug === slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.name,
    description: `${category.name} from AZ Food Corner — order online for fast delivery across Karachi.`,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const category = categories.find((entry) => entry.slug === slug);
  if (!category) notFound();

  const items = itemsForCategory(category.slug);
  const knownCategory = items[0] ? categoryForItem(items[0]) : category;

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1220px] px-2 pb-10 pt-4 sm:px-4 lg:px-6">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-[11px] text-ink-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/menu" className="hover:text-brand">
            Menu
          </Link>
          <span aria-hidden>/</span>
          <span className="font-semibold text-ink-soft">{knownCategory?.name ?? category.name}</span>
        </nav>

        <div className="relative aspect-[3/1] w-full overflow-hidden rounded-2xl bg-highlight lg:rounded-3xl">
          <Image
            src={cdnImage(category.image, 1200, 400)}
            alt={`${category.name} menu`}
            fill
            priority
            sizes="(min-width: 1220px) 1220px, 100vw"
            className="object-cover"
          />
        </div>

        <header className="mt-5 flex flex-wrap items-end justify-between gap-2">
          <h1 className="display-title text-[22px] leading-none sm:text-[26px]">{category.name}</h1>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </header>

        {items.length ? (
          <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} categorySlug={category.slug} variant="plain" />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-card px-6 py-14 text-center">
            <p className="font-display text-base font-bold">This section is being restocked</p>
            <p className="mt-1 text-sm text-ink-soft">
              Call {""}
              <a href="tel:03292020081" className="font-semibold text-brand">
                03292020081
              </a>{" "}
              and we will sort you out.
            </p>
            <Link href="/" className="btn-primary mt-5 h-10 px-5 text-sm">
              Back to the menu
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
