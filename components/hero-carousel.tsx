"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, site } from "@/data/site";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5500);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <section
      aria-label="Featured offers"
      className="mb-4 mt-4 w-full px-2 select-none sm:px-4 lg:mb-6 lg:mt-6 lg:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-lg lg:max-h-[87vh] lg:rounded-[2rem] lg:shadow-xl">
        {heroSlides.map((slide, slideIndex) => (
          <div
            key={slide.src}
            aria-hidden={slideIndex !== index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              slideIndex === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={slideIndex === 0}
              sizes="(max-width: 1024px) 100vw, 1400px"
              className="object-cover"
            />
          </div>
        ))}

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
          className="absolute left-2 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/50 active:scale-90 lg:h-11 lg:w-11"
        >
          <ChevronLeftIcon className="h-4 w-4 lg:h-5 lg:w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
          className="absolute right-2 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/50 active:scale-90 lg:h-11 lg:w-11"
        >
          <ChevronRightIcon className="h-4 w-4 lg:h-5 lg:w-5" />
        </button>

        <div className="absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 lg:bottom-4 lg:gap-2">
          {heroSlides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to slide ${slideIndex + 1}`}
              aria-current={slideIndex === index}
              onClick={() => go(slideIndex)}
              className={`h-1.5 rounded-full transition-all lg:h-2 ${
                slideIndex === index
                  ? "w-4 bg-white shadow-md lg:w-6"
                  : "w-1.5 bg-white/40 hover:bg-white/70 lg:w-2"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-2 right-2 z-30 flex items-center gap-1 rounded-md border border-brand/15 bg-white/95 px-1.5 py-0.5 shadow-sm lg:bottom-3 lg:right-3 lg:gap-1.5 lg:rounded-lg lg:px-2.5 lg:py-1">
          <span className="text-[5px] font-extrabold uppercase tracking-wide text-ink-soft md:text-[9px]">
            Secure Payments
          </span>
          <span className="flex items-center gap-0.5">
            <span className="rounded-[3px] bg-[#1a1f71] px-1 text-[6px] font-black italic text-white md:text-[8px]">
              VISA
            </span>
            <span className="rounded-[3px] bg-[#eb001b] px-1 text-[6px] font-black text-white md:text-[8px]">
              MC
            </span>
          </span>
        </div>
      </div>
      <p className="sr-only">
        {site.tagline}. Call {site.phone} to order.
      </p>
    </section>
  );
}
