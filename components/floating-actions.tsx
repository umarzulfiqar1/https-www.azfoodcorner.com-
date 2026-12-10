"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/providers";
import { formatPrice } from "@/lib/catalog";
import { site } from "@/data/site";
import { ArrowRightIcon, BagIcon, SearchIcon, WhatsAppIcon } from "@/components/icons";

export function FloatingActions() {
  const cart = useCart();
  const router = useRouter();
  const pathname = usePathname();

  function jumpToSearch() {
    if (pathname === "/") {
      document.getElementById("menu-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => document.getElementById("menu-search")?.focus(), 400);
      return;
    }
    router.push("/search");
  }

  return (
    <>
      <button
        type="button"
        onClick={jumpToSearch}
        aria-label="Search the menu"
        className="fixed bottom-6 left-6 z-[120] hidden h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:brightness-110 active:scale-95 md:flex"
      >
        <SearchIcon className="h-5 w-5" />
      </button>

      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-[120] flex h-11 w-11 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:brightness-105 active:scale-95 md:bottom-6 md:right-6 md:h-12 md:w-12"
      >
        <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
      </a>

      {cart.count > 0 && !cart.isOpen ? (
        <div className="pointer-events-none fixed bottom-4 left-1/2 z-[120] -translate-x-1/2 px-3 md:bottom-6">
          <button
            type="button"
            onClick={cart.open}
            className="pointer-events-auto flex animate-in-up items-center gap-2.5 rounded-full bg-gradient-to-b from-[#c8171d] to-[#9c0f14] py-2 pl-2 pr-3 text-white shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/25 transition active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <BagIcon className="h-[18px] w-[18px]" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em]">
              View Cart
            </span>
            <span className="h-4 w-px bg-white/30" />
            <span className="font-display text-[13px] font-bold">{formatPrice(cart.subtotal)}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </>
  );
}
