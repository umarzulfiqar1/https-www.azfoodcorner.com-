import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import {
  categories,
  categoryForItem,
  formatPrice,
  getItem,
  image as cdnImage,
  itemsForCategory,
  menuItems,
  slugify,
} from "@/lib/catalog";

type Params = { category: string; item: string };

export function generateStaticParams(): Params[] {
  return menuItems
    .map((item) => {
      const category = categories.find((entry) => entry.id === item.categoryId);
      if (!category) return null;
      return { category: category.slug, item: slugify(item.name) };
    })
    .filter((value): value is Params => Boolean(value));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category, item } = await params;
  const found = getItem(category, item);
  if (!found) return { title: "Item not found" };
  return {
    title: found.name,
    description: found.description || `${found.name} from AZ Food Corner — ${formatPrice(found.price)}.`,
    alternates: { canonical: `/menu/${category}/${item}` },
  };
}

export default async function MenuItemPage({ params }: { params: Promise<Params> }) {
  const { category: categorySlug, item: itemSlug } = await params;
  const item = getItem(categorySlug, itemSlug);
  const category = categories.find((entry) => entry.slug === categorySlug);
  if (!item || !category) notFound();

  const parent = categoryForItem(item) ?? category;
  const related = itemsForCategory(categorySlug)
    .filter((entry) => entry.id !== item.id)
    .slice(0, 4);

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-[1100px] px-3 pb-12 pt-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] text-ink-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href={`/category/${parent.slug}`} className="hover:text-brand">
            {parent.name}
          </Link>
          <span aria-hidden>/</span>
          <span className="font-semibold text-ink-soft">{item.name}</span>
        </nav>

        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white shadow-lg">
            <Image
              src={cdnImage(item.image, 900, 900)}
              alt={item.name}
              fill
              priority
              sizes="(min-width: 768px) 520px, 100vw"
              className="object-cover"
            />
            {item.badge ? (
              <span
                className="absolute left-0 top-0 py-1.5 pl-3 pr-4 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md"
                style={{
                  backgroundColor: item.badge.color === "default" ? "#D62828" : item.badge.color,
                  clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)",
                }}
              >
                {item.badge.text}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col">
            <p className="eyebrow text-brand">{parent.name}</p>
            <h1 className="mt-1.5 font-display text-[26px] font-bold leading-tight sm:text-[32px]">
              {item.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="font-display text-[24px] font-bold text-brand">
                {formatPrice(item.price)}
              </span>
              {item.compareAtPrice ? (
                <span className="text-sm font-medium text-strike line-through">
                  {formatPrice(item.compareAtPrice)}
                </span>
              ) : null}
              {item.compareAtPrice ? (
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand">
                  Save {formatPrice(item.compareAtPrice - item.price)}
                </span>
              ) : null}
            </div>

            {item.description ? (
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{item.description}</p>
            ) : null}

            <dl className="mt-5 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border border-line bg-card px-3 py-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  Delivery
                </dt>
                <dd className="mt-0.5 font-semibold">30–45 min · 4 PM – 3 AM</dd>
              </div>
              <div className="rounded-xl border border-line bg-card px-3 py-2.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  Payment
                </dt>
                <dd className="mt-0.5 font-semibold">Cash or online</dd>
              </div>
            </dl>

            <div className="mt-6">
              <AddToCart item={item} />
            </div>

            <p className="mt-3 text-[11px] text-ink-muted">
              Need help? Call{" "}
              <a href="tel:03292020081" className="font-semibold text-brand">
                03292020081
              </a>
            </p>
          </div>
        </div>

        {related.length ? (
          <section className="mt-12">
            <h2 className="display-title text-lg">More from {parent.name}</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-5 md:grid-cols-4 md:gap-4">
              {related.map((entry) => (
                <ProductCard key={entry.id} item={entry} categorySlug={parent.slug} variant="plain" />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
