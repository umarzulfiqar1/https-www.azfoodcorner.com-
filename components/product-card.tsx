"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers";
import { image as cdnImage, formatPrice, slugify } from "@/lib/catalog";
import { PlusIcon } from "@/components/icons";
import type { MenuItem } from "@/lib/types";

type Props = {
  item: MenuItem;
  categorySlug: string;
  /** feature cards appear on the interactive menu with badge + quick add. */
  variant?: "feature" | "plain";
};

export function ProductCard({ item, categorySlug, variant = "feature" }: Props) {
  const { add } = useCart();
  const href = `/menu/${categorySlug}/${slugify(item.name)}`;
  const badge = variant === "feature" ? item.badge : null;
  const ribbonColor = !badge || badge.color === "default" ? "#D62828" : badge.color;

  return (
    <article className="group relative flex flex-col">
      <Link
        href={href}
        className="relative block aspect-square overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(31,31,31,0.05)]"
      >
        <Image
          src={cdnImage(item.image, 600, 600)}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="select-none object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {badge ? (
          <span
            className="absolute left-0 top-0 z-10 py-1 pl-2.5 pr-4 font-display text-[9px] font-extrabold uppercase tracking-wider text-white shadow-[0_4px_10px_-4px_rgba(0,0,0,0.6)] sm:text-[10px]"
            style={{
              backgroundColor: ribbonColor,
              clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)",
            }}
          >
            {badge.text}
          </span>
        ) : null}
      </Link>

      {variant === "feature" ? (
        <button
          type="button"
          aria-label="Add to cart"
          onClick={() => add(item)}
          className="absolute bottom-[52px] right-1.5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#cb1a20] to-[#9d0f14] text-white shadow-[0_6px_14px_-6px_rgba(0,0,0,0.8)] ring-[3px] ring-[#f0c875]/80 transition active:scale-90 sm:right-2 sm:h-11 sm:w-11"
        >
          <PlusIcon className="h-5 w-5" strokeWidth={2.4} />
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
          />
        </button>
      ) : null}

      <div className="mt-2 px-0.5 sm:mt-2.5">
        <Link
          href={href}
          className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink transition-colors hover:text-brand sm:text-[15px]"
        >
          {item.name}
        </Link>
        <p className="mt-1 flex flex-wrap items-baseline gap-1.5">
          <span className="text-[13px] font-bold text-brand sm:text-[15px]">
            {formatPrice(item.price)}
          </span>
          {item.compareAtPrice ? (
            <span className="text-[11px] font-medium text-strike line-through sm:text-xs">
              {formatPrice(item.compareAtPrice)}
            </span>
          ) : null}
        </p>
      </div>
    </article>
  );
}
