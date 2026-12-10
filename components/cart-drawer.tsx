"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart, useOrder } from "@/components/providers";
import { image as cdnImage, formatPrice } from "@/lib/catalog";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";

export function CartDrawer() {
  const cart = useCart();
  const order = useOrder();

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") cart.close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cart.isOpen, cart]);

  if (!cart.isOpen) return null;

  const delivery = order.type === "delivery";

  return (
    <div className="fixed inset-0 z-[140] flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        onClick={cart.close}
        className="absolute inset-0 animate-fade bg-black/50"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="relative z-10 flex h-full w-full max-w-[420px] animate-in-right flex-col bg-card shadow-2xl"
      >
        <header className="flex h-14 shrink-0 items-center justify-between bg-brand px-4 text-white">
          <div className="flex items-center gap-2.5">
            <BagIcon className="h-5 w-5" />
            <h2 className="font-display text-[15px] font-bold">Your Cart</h2>
            {cart.count > 0 ? (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold">
                {cart.count}
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={cart.close}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-page text-ink-muted">
              <BagIcon className="h-7 w-7" />
            </span>
            <div>
              <p className="font-display text-base font-bold">Your cart is empty</p>
              <p className="mt-1 text-sm text-ink-soft">Add items from the menu to get started</p>
            </div>
            <Link href="/" onClick={cart.close} className="btn-primary h-11 px-6 text-sm">
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="mb-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => order.setType("delivery")}
                  aria-pressed={delivery}
                  className={`h-10 rounded-xl border text-xs font-bold uppercase tracking-wide transition ${
                    delivery
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-line bg-card text-brand hover:bg-highlight"
                  }`}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => order.setType("pickup")}
                  aria-pressed={!delivery}
                  className={`h-10 rounded-xl border text-xs font-bold uppercase tracking-wide transition ${
                    !delivery
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-line bg-card text-brand hover:bg-highlight"
                  }`}
                >
                  Pick-Up
                </button>
              </div>

              {delivery ? (
                <button
                  type="button"
                  onClick={order.open}
                  className="mb-4 flex w-full items-center justify-between rounded-xl border border-dashed border-brand/30 bg-page px-3 py-2.5 text-left"
                >
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                      Delivery Area
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {order.area ?? "Select your area"}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-brand">Change</span>
                </button>
              ) : null}

              <ul className="space-y-3">
                {cart.items.map((line) => (
                  <li
                    key={line.id}
                    className="flex gap-3 rounded-2xl border border-line/70 bg-page/60 p-2.5"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white">
                      <Image
                        src={cdnImage(line.image, 200, 200)}
                        alt={line.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-2 text-[13px] font-semibold leading-snug">
                          {line.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => cart.remove(line.id)}
                          aria-label={`Remove ${line.name}`}
                          className="shrink-0 rounded-full p-1 text-ink-muted transition hover:bg-white hover:text-brand"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[13px] font-bold text-brand">
                          {formatPrice(line.price * line.quantity)}
                        </span>
                        <div className="flex items-center gap-1 rounded-full border border-line bg-card">
                          <button
                            type="button"
                            aria-label={`Decrease ${line.name}`}
                            onClick={() => cart.decrement(line.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-brand transition hover:bg-highlight"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-4 text-center text-xs font-bold">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${line.name}`}
                            onClick={() => cart.increment(line.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-brand transition hover:bg-highlight"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={cart.clear}
                className="mt-4 text-xs font-semibold text-ink-muted underline-offset-2 hover:text-brand hover:underline"
              >
                Clear cart
              </button>
            </div>

            <footer className="shrink-0 border-t border-line bg-card px-4 py-4">
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-ink-soft">Subtotal</span>
                <span className="font-display text-base font-bold">{formatPrice(cart.subtotal)}</span>
              </div>
              <p className="mb-3 text-[11px] text-ink-muted">
                {delivery
                  ? order.area
                    ? `Delivering to ${order.area}. Delivery charges confirmed on the call.`
                    : "Select a delivery area to continue."
                  : "Pick-up from 757-C Central Commercial Area, Gulshan-e-Johar."}
              </p>
              <Link
                href="/checkout"
                onClick={cart.close}
                className={`btn-primary h-12 w-full text-sm ${
                  delivery && !order.area ? "pointer-events-none opacity-60" : ""
                }`}
              >
                Go to Checkout
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
