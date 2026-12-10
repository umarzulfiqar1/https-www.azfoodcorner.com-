"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";

export function SearchField({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = value.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <div className="mb-1 mt-1.5 w-full px-4">
      <form
        onSubmit={submit}
        role="search"
        className="relative mx-auto flex w-full max-w-[820px] items-center"
      >
        <label htmlFor="menu-search" className="sr-only">
          Search the menu
        </label>
        <SearchIcon className="pointer-events-none absolute left-4 h-5 w-5 text-ink-muted" />
        <input
          id="menu-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={site.searchPlaceholder}
          className="h-12 w-full rounded-full border-2 border-brand bg-card pl-11 pr-16 text-sm text-ink shadow-sm outline-none transition placeholder:text-ink-muted focus:shadow-md lg:h-14 lg:pl-12 lg:text-[15px]"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-[#c8171d] to-[#9c0f14] text-white shadow-md transition active:scale-95 lg:right-2 lg:h-11 lg:w-11"
        >
          <ArrowRightIcon className="h-4 w-4 lg:h-5 lg:w-5" />
        </button>
      </form>
    </div>
  );
}
