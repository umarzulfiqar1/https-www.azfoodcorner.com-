import type { Metadata } from "next";
import { TrackOrderForm } from "@/components/track-order-form";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Track Order",
  description: "Check the status of your AZ Food Corner order.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-2xl px-3 pb-14 pt-6 sm:px-6">
        <p className="eyebrow text-brand">Delivery</p>
        <h1 className="mt-1 font-display text-[26px] font-bold leading-tight sm:text-[32px]">
          Track your order
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Enter the order number we shared on the phone and we will show you where your food is.
          Open daily {site.hours}.
        </p>
        <div className="mt-5">
          <TrackOrderForm />
        </div>
      </div>
    </div>
  );
}
