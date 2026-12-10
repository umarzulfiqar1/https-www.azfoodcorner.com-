"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { deliveryAreas, site } from "@/data/site";
import { useOrder } from "@/components/providers";
import { ChevronDownIcon, CloseIcon } from "@/components/icons";

export function OrderTypeModal() {
  const order = useOrder();
  const [area, setArea] = useState<string>("");

  useEffect(() => {
    if (order.isOpen) setArea(order.area ?? "");
  }, [order.isOpen, order.area]);

  useEffect(() => {
    if (!order.isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && order.area) order.close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [order]);

  if (!order.isOpen) return null;

  const isPickup = order.type === "pickup";
  const canSubmit = isPickup || Boolean(area);

  function submit() {
    if (!canSubmit) return;
    if (isPickup) {
      order.setArea("");
      order.close();
      return;
    }
    order.setArea(area);
    order.close();
  }

  return (
    <div className="fixed inset-0 z-[170] flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 animate-fade bg-black/60 backdrop-blur-[2px]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-type-title"
        className="relative z-10 w-full max-w-[400px] overflow-hidden rounded-2xl bg-card shadow-2xl md:w-[420px] md:max-w-none"
      >
        <div className="relative h-16 w-full shrink-0 bg-brand">
          <div className="absolute left-1/2 top-1/2 h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-white p-0.5 shadow-lg ring-4 ring-white/30">
            <Image src={site.logo} alt={site.name} fill sizes="62px" className="object-contain" />
          </div>
          {order.area ? (
            <button
              type="button"
              onClick={order.close}
              aria-label="Close"
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="px-4 pb-5 pt-9 sm:px-6 sm:pb-6 sm:pt-10">
          <h2
            id="order-type-title"
            className="mb-4 text-center font-display text-[15px] font-bold text-ink sm:text-base"
          >
            Select Your Order Type
          </h2>

          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => order.setType("delivery")}
              aria-pressed={!isPickup}
              className={`h-9 rounded-xl border text-xs font-bold uppercase tracking-wide transition sm:h-10 ${
                !isPickup
                  ? "border-brand bg-brand text-white shadow-sm"
                  : "border-line bg-card text-brand hover:bg-highlight"
              }`}
            >
              Delivery
            </button>
            <button
              type="button"
              onClick={() => order.setType("pickup")}
              aria-pressed={isPickup}
              className={`h-9 rounded-xl border text-xs font-bold uppercase tracking-wide transition sm:h-10 ${
                isPickup
                  ? "border-brand bg-brand text-white shadow-sm"
                  : "border-line bg-card text-brand hover:bg-highlight"
              }`}
            >
              Pick-Up
            </button>
          </div>

          {!isPickup ? (
            <div className="mb-4">
              <label
                htmlFor="order-area"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft"
              >
                Delivery Area
              </label>
              <div className="relative">
                <select
                  id="order-area"
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className="h-10 w-full appearance-none rounded-lg border border-line bg-page px-3 pr-9 text-[13px] font-medium text-ink outline-none transition focus:border-brand"
                >
                  <option value="">Search area...</option>
                  {deliveryAreas.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              </div>
            </div>
          ) : (
            <p className="mb-4 rounded-lg bg-page px-3 py-2.5 text-[12px] leading-relaxed text-ink-soft">
              Pick-up from {site.address}.
            </p>
          )}

          <button
            type="button"
            onClick={submit}
            disabled={!canSubmit}
            className="btn-primary h-10 w-full text-[13px] sm:h-11 sm:text-sm disabled:pointer-events-none disabled:opacity-60"
          >
            {isPickup ? "Start Pick-Up Order" : "Select Location"}
          </button>

          <p className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            {site.hours} · {site.phone}
          </p>
        </div>
      </div>
    </div>
  );
}
