"use client";

import { useState } from "react";
import { useCart } from "@/components/providers";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/icons";
import type { MenuItem } from "@/lib/types";

export function AddToCart({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(item, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex h-12 w-fit items-center gap-1 rounded-full border border-line bg-card px-1">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full text-brand transition hover:bg-highlight"
        >
          <MinusIcon className="h-4 w-4" />
        </button>
        <span aria-live="polite" className="min-w-8 text-center text-sm font-bold">
          {quantity}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((value) => Math.min(99, value + 1))}
          className="flex h-9 w-9 items-center justify-center rounded-full text-brand transition hover:bg-highlight"
        >
          <PlusIcon className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="btn-primary h-12 flex-1 gap-2 px-7 text-sm sm:flex-none sm:min-w-[220px]"
      >
        {added ? (
          <>
            <CheckIcon className="h-4 w-4" />
            Added to cart
          </>
        ) : (
          <>Add to Cart</>
        )}
      </button>
    </div>
  );
}
