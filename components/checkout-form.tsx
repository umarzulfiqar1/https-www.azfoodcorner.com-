"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCart, useOrder } from "@/components/providers";
import { deliveryAreas, site } from "@/data/site";
import { image as cdnImage, formatPrice } from "@/lib/catalog";
import { BagIcon, CheckIcon, ChevronDownIcon, ClockIcon, PinIcon } from "@/components/icons";

type Payment = "cod" | "online";

export function CheckoutForm() {
  const cart = useCart();
  const order = useOrder();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<Payment>("cod");
  const [placed, setPlaced] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const delivery = order.type === "delivery";
  const total = cart.subtotal;
  const orderRef = useMemo(
    () => `AZ-${Math.floor(100000 + Math.random() * 899999)}`,
    [],
  );

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.items.length) return;
    setPlaced(orderRef);
    cart.clear();
  }

  if (!mounted) {
    return <div className="h-64 animate-pulse rounded-2xl bg-card" aria-hidden />;
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-line bg-card px-6 py-12 text-center shadow-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
          <CheckIcon className="h-7 w-7" strokeWidth={2.4} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold">Order placed!</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Thanks {name.split(" ")[0] || "friend"} — your order{" "}
          <span className="font-bold text-brand">{placed}</span> is in the kitchen. We will call{" "}
          {phone || "you"} to confirm.
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.14em] text-ink-muted">
          {delivery ? "Delivery" : "Pick-up"} · {site.hours}
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary h-11 px-6 text-sm">
            Order again
          </Link>
          <Link href="/track-order" className="btn-soft h-11 px-6 text-sm">
            Track order
          </Link>
        </div>
      </div>
    );
  }

  if (!cart.items.length) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-line bg-card px-6 py-14 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-page text-ink-muted">
          <BagIcon className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-display text-xl font-bold">Your cart is empty</h1>
        <p className="mt-1 text-sm text-ink-soft">Add a few items before heading to checkout.</p>
        <Link href="/" className="btn-primary mt-5 h-11 px-6 text-sm">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={placeOrder} className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-4">
        <section className="rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 className="font-display text-[15px] font-bold">Order type</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => order.setType("delivery")}
              aria-pressed={delivery}
              className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-xs font-bold uppercase tracking-wide transition ${
                delivery
                  ? "border-brand bg-brand text-white shadow-sm"
                  : "border-line bg-card text-brand hover:bg-highlight"
              }`}
            >
              <PinIcon className="h-4 w-4" /> Delivery
            </button>
            <button
              type="button"
              onClick={() => order.setType("pickup")}
              aria-pressed={!delivery}
              className={`flex h-11 items-center justify-center gap-2 rounded-xl border text-xs font-bold uppercase tracking-wide transition ${
                !delivery
                  ? "border-brand bg-brand text-white shadow-sm"
                  : "border-line bg-card text-brand hover:bg-highlight"
              }`}
            >
              <BagIcon className="h-4 w-4" /> Pick-Up
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 className="font-display text-[15px] font-bold">Your details</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                Full name
              </span>
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Umar Zulfiqar"
                className="h-11 w-full rounded-xl border border-line bg-page px-3 text-sm outline-none transition focus:border-brand"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                Phone
              </span>
              <input
                required
                inputMode="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="03XX XXXXXXX"
                className="h-11 w-full rounded-xl border border-line bg-page px-3 text-sm outline-none transition focus:border-brand"
              />
            </label>

            {delivery ? (
              <>
                <label className="block">
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    Area
                  </span>
                  <span className="relative block">
                    <select
                      required
                      value={order.area ?? ""}
                      onChange={(event) => order.setArea(event.target.value)}
                      className="h-11 w-full appearance-none rounded-xl border border-line bg-page px-3 pr-9 text-sm outline-none transition focus:border-brand"
                    >
                      <option value="">Select area...</option>
                      {deliveryAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  </span>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    Complete address
                  </span>
                  <input
                    required
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="House, street, landmark"
                    className="h-11 w-full rounded-xl border border-line bg-page px-3 text-sm outline-none transition focus:border-brand"
                  />
                </label>
              </>
            ) : (
              <p className="sm:col-span-2 rounded-xl bg-page px-3 py-3 text-[13px] leading-relaxed text-ink-soft">
                Pick up from <span className="font-semibold text-ink">{site.address}</span>. We will
                call when it is ready.
              </p>
            )}

            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                Notes (optional)
              </span>
              <input
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Extra ketchup, no onions..."
                className="h-11 w-full rounded-xl border border-line bg-page px-3 text-sm outline-none transition focus:border-brand"
              />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-card p-4 sm:p-5">
          <h2 className="font-display text-[15px] font-bold">Payment method</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(
              [
                { id: "cod", title: "Cash on delivery", note: "Pay the rider when it arrives" },
                { id: "online", title: "Online payment", note: "Card or wallet at confirmation" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setPayment(option.id)}
                aria-pressed={payment === option.id}
                className={`rounded-xl border px-3 py-3 text-left transition ${
                  payment === option.id
                    ? "border-brand bg-brand/5 ring-1 ring-brand"
                    : "border-line hover:bg-page"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold">{option.title}</span>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      payment === option.id ? "border-brand bg-brand text-white" : "border-line"
                    }`}
                  >
                    {payment === option.id ? <CheckIcon className="h-2.5 w-2.5" /> : null}
                  </span>
                </span>
                <span className="mt-0.5 block text-[11px] text-ink-muted">{option.note}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <aside className="rounded-2xl border border-line bg-card p-4 sm:p-5 lg:sticky lg:top-20">
        <h2 className="font-display text-[15px] font-bold">Order summary</h2>
        <ul className="mt-3 space-y-2.5">
          {cart.items.map((line) => (
            <li key={line.id} className="flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white">
                <Image
                  src={cdnImage(line.image, 120, 120)}
                  alt={line.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-1 text-[12px] font-semibold">{line.name}</span>
                <span className="text-[11px] text-ink-muted">× {line.quantity}</span>
              </span>
              <span className="text-[12px] font-bold text-brand">
                {formatPrice(line.price * line.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2 border-t border-dashed border-line pt-3 text-[13px]">
          <div className="flex justify-between text-ink-soft">
            <dt>Subtotal</dt>
            <dd>{formatPrice(cart.subtotal)}</dd>
          </div>
          <div className="flex justify-between text-ink-soft">
            <dt>{delivery ? "Delivery" : "Pick-up"}</dt>
            <dd className="font-semibold text-emerald-600">{delivery ? "On the call" : "Free"}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2 font-display text-[15px] font-bold">
            <dt>Total</dt>
            <dd className="text-brand">{formatPrice(total)}</dd>
          </div>
        </dl>

        <button type="submit" className="btn-primary mt-4 h-12 w-full text-sm">
          Place Order
        </button>
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
          <ClockIcon className="h-3.5 w-3.5" />
          Delivery in 30–45 minutes · {site.hours}
        </p>
      </aside>
    </form>
  );
}
