import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Confirm your AZ Food Corner order.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="flex-1 bg-page">
      <div className="mx-auto w-full max-w-5xl px-3 pb-14 pt-6 sm:px-6">
        <h1 className="display-title text-[24px] leading-none sm:text-[28px]">Checkout</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Confirm your details and we will start cooking right away.
        </p>
        <div className="mt-5">
          <CheckoutForm />
        </div>
      </div>
    </div>
  );
}
