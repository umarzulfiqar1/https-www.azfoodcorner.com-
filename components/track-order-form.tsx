"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { CheckIcon, ClockIcon, PinIcon } from "@/components/icons";

export function TrackOrderForm() {
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (reference.trim()) setSubmitted(reference.trim().toUpperCase());
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <label className="sr-only" htmlFor="order-ref">
          Order number
        </label>
        <input
          id="order-ref"
          value={reference}
          onChange={(event) => setReference(event.target.value)}
          placeholder="Order number e.g. AZ-482910"
          className="h-11 flex-1 rounded-xl border border-line bg-page px-3 text-sm outline-none transition focus:border-brand"
        />
        <button type="submit" className="btn-primary h-11 px-6 text-sm">
          Track Order
        </button>
      </form>

      {submitted ? (
        <div className="mt-5 rounded-xl border border-line bg-page p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
            Order {submitted}
          </p>
          <ol className="mt-3 space-y-3 text-[13px]">
            <li className="flex items-center gap-2.5 font-semibold text-emerald-700">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              Order confirmed
            </li>
            <li className="flex items-center gap-2.5 text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                <ClockIcon className="h-3.5 w-3.5" />
              </span>
              In the kitchen — baking now
            </li>
            <li className="flex items-center gap-2.5 text-ink-muted">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line bg-card">
                <PinIcon className="h-3.5 w-3.5" />
              </span>
              Out for delivery
            </li>
          </ol>
          <p className="mt-4 text-[11px] text-ink-muted">
            Live rider tracking is confirmed on the call. Questions? {site.phone}
          </p>
        </div>
      ) : null}
    </div>
  );
}
