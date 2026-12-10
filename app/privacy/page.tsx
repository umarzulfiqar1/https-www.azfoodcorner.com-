import type { Metadata } from "next";
import Link from "next/link";
import { privacyPolicy, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AZ Food Corner collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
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
          <p className="eyebrow text-brand">Last updated: {privacyPolicy.updated}</p>
          <h1 className="mt-1.5 font-display text-[26px] font-bold leading-tight text-ink sm:text-[32px]">
            {site.name} Privacy Policy
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{privacyPolicy.intro}</p>
        </header>

        <article className="mt-4 rounded-2xl border border-line bg-card px-5 py-2 sm:px-7">
          {privacyPolicy.sections.map((section) => (
            <section
              key={section.title}
              className="border-dashed border-line py-5 [&:not(:last-child)]:border-b"
            >
              <h2 className="font-display text-[15px] font-bold text-ink">{section.title}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft sm:text-sm">
                {section.body}
              </p>
            </section>
          ))}
        </article>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-card px-5 py-4 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">Phone</p>
            <a href={site.phoneHref} className="mt-1 block font-semibold text-brand">
              {site.phone}
            </a>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Email
            </p>
            <a href={`mailto:${site.email}`} className="mt-1 block break-all font-semibold text-brand">
              {site.email}
            </a>
          </div>
          <div className="rounded-2xl border border-line bg-card px-5 py-4 text-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Address
            </p>
            <p className="mt-1 leading-relaxed text-ink-soft">{site.address}</p>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Hours
            </p>
            <p className="mt-1 font-semibold text-ink">{site.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
