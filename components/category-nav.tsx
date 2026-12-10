"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/catalog";
import { ChevronRightIcon, CloseIcon, MenuIcon } from "@/components/icons";

type Props = {
  /** When provided, the bar scroll-spies the on-page sections instead of navigating. */
  sections?: { slug: string; name: string }[];
  activeSlug?: string;
};

export function CategoryNav({ sections, activeSlug }: Props) {
  const scroller = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(activeSlug ?? sections?.[0]?.slug ?? "");
  const [sheetOpen, setSheetOpen] = useState(false);
  const isHome = Boolean(sections);

  useEffect(() => {
    if (activeSlug) setActive(activeSlug);
  }, [activeSlug]);

  useEffect(() => {
    if (!sections?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible?.target.id) setActive(visible.target.id.replace(/^cat-/, ""));
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );
    for (const section of sections) {
      const el = document.getElementById(`cat-${section.slug}`);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const node = scroller.current?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    node?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  const hrefFor = (slug: string) => (isHome ? `#cat-${slug}` : `/category/${slug}`);

  return (
    <>
      <div className="sticky top-0 z-50 w-full bg-brand text-white shadow-[0_6px_18px_-10px_rgba(0,0,0,0.6)]">
        <div className="flex h-12 w-full items-center">
          <button
            type="button"
            aria-label="Open Category List Bottom Sheet"
            onClick={() => setSheetOpen(true)}
            className="flex h-full w-11 shrink-0 items-center justify-center border-r border-white/15 transition-colors hover:bg-white/10 active:scale-95 lg:w-12"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <div
            ref={scroller}
            className="no-scrollbar flex h-full flex-1 items-center gap-1 overflow-x-auto px-1.5"
          >
            {categories.map((category) => {
              const isActive = active === category.slug;
              return (
                <Link
                  key={category.id}
                  href={hrefFor(category.slug)}
                  data-slug={category.slug}
                  scroll={false}
                  onClick={
                    isHome
                      ? (event) => {
                          event.preventDefault();
                          setActive(category.slug);
                          document
                            .getElementById(`cat-${category.slug}`)
                            ?.scrollIntoView({ behavior: "smooth", block: "start" });
                          window.history.replaceState(null, "", `#cat-${category.slug}`);
                        }
                      : undefined
                  }
                  className={`relative flex shrink-0 items-center justify-center rounded-full px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-wide transition-all sm:px-4 sm:text-xs md:px-5 md:py-2 md:text-[13px] ${
                    isActive
                      ? "bg-white text-brand shadow-md"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {category.name}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Scroll categories"
            onClick={() => scroller.current?.scrollBy({ left: 320, behavior: "smooth" })}
            className="hidden h-full w-11 shrink-0 items-center justify-center border-l border-white/15 transition-colors hover:bg-white/10 md:flex"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {sheetOpen ? (
        <div className="fixed inset-0 z-[150] flex items-end justify-center">
          <button
            type="button"
            aria-label="Close category list"
            onClick={() => setSheetOpen(false)}
            className="absolute inset-0 animate-fade bg-black/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg animate-in-up rounded-t-3xl bg-card p-4 pb-8 shadow-2xl">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-ink/15" />
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">Browse the menu</h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-page text-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="grid max-h-[55vh] grid-cols-2 gap-2 overflow-y-auto pr-1">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  onClick={() => setSheetOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-line bg-page px-3 py-2.5 text-sm font-semibold transition hover:bg-highlight"
                >
                  <span>{category.name}</span>
                  <ChevronRightIcon className="h-4 w-4 text-brand" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
