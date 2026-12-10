import type { Metadata } from "next";
import Link from "next/link";
import { faqs, site } from "@/data/site";
import { PlusIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about delivery areas, timings, family deals and payment methods at AZ Food Corner.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-3xl px-3 pb-14 pt-5 sm:px-6">
        <Link
          href="/"
          className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted transition hover:text-brand"
        >
          <span aria-hidden>←</span> Back to home
        </Link>

        <header className="rounded-2xl bg-highlight px-5 py-6 sm:px-7">
          <p className="eyebrow text-brand">Help center</p>
          <h1 className="mt-1.5 font-display text-[26px] font-bold leading-tight text-ink sm:text-[32px]">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Here are the most common questions our customers ask about ordering, delivery, and
            payments at {site.name}.
          </p>
        </header>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              className="group border-dashed border-line [&:not(:last-child)]:border-b"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-[13px] font-semibold text-ink transition hover:text-brand sm:px-5 sm:text-sm">
                {faq.q}
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <PlusIcon className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-45" />
                </span>
              </summary>
              <p className="px-4 pb-4 text-[13px] leading-relaxed text-ink-soft sm:px-5">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-card px-5 py-5 text-sm">
          <p className="font-display text-[15px] font-bold">Still need help?</p>
          <p className="mt-1 text-ink-soft">
            Call us on{" "}
            <a href={site.phoneHref} className="font-semibold text-brand">
              {site.phone}
            </a>{" "}
            between {site.hours}, or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-brand">
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
