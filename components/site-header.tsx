"use client";

import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { useCart, useOrder } from "@/components/providers";
import { CartIcon, ChevronDownIcon, PhoneIcon, PinIcon } from "@/components/icons";

export function SiteHeader() {
  const { count, open } = useCart();
  const order = useOrder();

  const label = order.type === "pickup" ? "Pick-Up" : "Delivery";
  const area = order.area ?? site.areaLabel;

  return (
    <header className="relative z-[60] h-13 w-full bg-brand text-white lg:h-16">
      <div className="flex h-full w-full items-center justify-between px-3 sm:px-4 lg:px-6">
        <div className="flex items-center gap-3 lg:gap-5">
          <button
            type="button"
            onClick={order.open}
            className="group flex items-center gap-2 rounded-md border border-dashed border-white/40 px-2 py-1 text-left transition-colors hover:bg-white/10 lg:px-3 lg:py-1.5"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/12 lg:h-8 lg:w-8">
              <PinIcon className="h-4 w-4" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-white/75 lg:text-[10px]">
                {label}
              </span>
              <span className="flex max-w-[100px] items-center gap-1 text-[11px] font-semibold lg:max-w-none lg:text-xs">
                <span className="truncate">{area}</span>
                <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-80" />
              </span>
            </span>
          </button>

          <span aria-hidden className="hidden h-8 w-px bg-white/20 lg:block" />

          <a
            href={site.phoneHref}
            className="hidden items-center gap-2.5 transition-opacity hover:opacity-85 lg:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12">
              <PhoneIcon className="h-4 w-4" />
            </span>
            <span className="text-[15px] font-medium tracking-wide">{site.phone}</span>
          </a>
        </div>

        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="absolute left-1/2 top-1 h-[74px] w-[74px] -translate-x-1/2 overflow-hidden rounded-full bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ring-4 ring-white/25 transition-transform hover:scale-[1.03] lg:top-2.5 lg:h-[96px] lg:w-[96px]"
        >
          <Image
            src={site.logo}
            alt={site.name}
            fill
            sizes="96px"
            priority
            className="object-contain"
          />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            aria-label="Open Cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-md transition-transform active:scale-95"
          >
            <CartIcon className="h-[19px] w-[19px]" />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}

