import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { image as cdnImage, menuSections } from "@/lib/catalog";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse the full AZ Food Corner menu — deals, pizzas, zinger burgers, pasta, fries and drinks with fast delivery across Karachi.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  const sections = menuSections();

  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-5xl px-3 pb-6 pt-10 sm:px-6 lg:pt-14">
        <header className="text-center">
          <h1 className="display-title text-[26px] leading-tight text-ink sm:text-3xl lg:text-4xl">
            AZ Food Corner Menu
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Browse our full menu and order online for fast delivery or pickup.
          </p>
        </header>

        <div className="mx-auto mt-7 grid max-w-3xl gap-3 sm:grid-cols-3 sm:gap-4">
          {sections.map(({ category, items }) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-card p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="relative block aspect-[3/1] w-full overflow-hidden rounded-xl bg-highlight">
                <Image
                  src={cdnImage(category.image, 600, 240)}
                  alt={category.name}
                  fill
                  sizes="(min-width: 640px) 300px, 90vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </span>
              <span className="mt-3 flex items-start justify-between gap-2 px-1">
                <span>
                  <span className="block font-display text-[15px] font-semibold leading-tight text-ink">
                    {category.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-muted">
                    {items.length} {items.length === 1 ? "Item" : "Items"}
                  </span>
                </span>
                <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-brand" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/" className="btn-primary h-12 gap-2 px-7 text-sm">
            Open Interactive Menu
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          Tap a section to jump straight into the interactive menu
        </p>
      </div>
    </div>
  );
}
