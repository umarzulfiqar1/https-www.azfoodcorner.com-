"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, MenuItem, OrderType } from "@/lib/types";

const CART_KEY = "restaurant_cart_state_azfoodcorner";
const ORDER_KEY = "azfoodcorner_order";

type CartState = {
  items: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  add: (item: MenuItem, quantity?: number) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

type OrderState = {
  type: OrderType;
  area: string | null;
  isOpen: boolean;
  ready: boolean;
  setType: (type: OrderType) => void;
  setArea: (area: string) => void;
  open: () => void;
  close: () => void;
};

const CartContext = createContext<CartState | null>(null);
const OrderContext = createContext<OrderState | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [type, setTypeState] = useState<OrderType>("delivery");
  const [area, setAreaState] = useState<string | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderReady, setOrderReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as { items?: CartLine[] };
        if (Array.isArray(parsed.items)) setItems(parsed.items);
      }
    } catch {
      /* ignore malformed storage */
    }

    try {
      const storedOrder = window.localStorage.getItem(ORDER_KEY);
      if (storedOrder) {
        const parsed = JSON.parse(storedOrder) as { type?: OrderType; area?: string | null };
        if (parsed.type === "delivery" || parsed.type === "pickup") setTypeState(parsed.type);
        if (parsed.area) setAreaState(parsed.area);
      }
    } catch {
      /* ignore malformed storage */
    }

    setHydrated(true);
    setOrderReady(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      CART_KEY,
      JSON.stringify({ items, promoCode: null, promoDiscount: 0, appliedPromo: null }),
    );
  }, [items, hydrated]);

  useEffect(() => {
    if (!orderReady) return;
    window.localStorage.setItem(ORDER_KEY, JSON.stringify({ type, area }));
  }, [type, area, orderReady]);

  // First-visit order type prompt, mirroring the live storefront.
  useEffect(() => {
    if (!orderReady) return;
    if (!area && type !== "pickup") {
      const timer = window.setTimeout(() => setOrderOpen(true), 600);
      return () => window.clearTimeout(timer);
    }
  }, [orderReady, area, type]);

  const add = useCallback((item: MenuItem, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((line) => line.id === item.id);
      if (existing) {
        return current.map((line) =>
          line.id === item.id ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }
      return [
        ...current,
        { id: item.id, name: item.name, price: item.price, image: item.image, quantity },
      ];
    });
  }, []);

  const increment = useCallback((id: string) => {
    setItems((current) =>
      current.map((line) => (line.id === id ? { ...line, quantity: line.quantity + 1 } : line)),
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setItems((current) =>
      current
        .map((line) => (line.id === id ? { ...line, quantity: line.quantity - 1 } : line))
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((current) => current.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const cartValue = useMemo<CartState>(() => {
    const count = items.reduce((total, line) => total + line.quantity, 0);
    const subtotal = items.reduce((total, line) => total + line.price * line.quantity, 0);
    return {
      items,
      count,
      subtotal,
      isOpen: cartOpen,
      add,
      increment,
      decrement,
      remove,
      clear,
      open: () => setCartOpen(true),
      close: () => setCartOpen(false),
    };
  }, [items, cartOpen, add, increment, decrement, remove, clear]);

  const orderValue = useMemo<OrderState>(
    () => ({
      type,
      area,
      isOpen: orderOpen,
      ready: orderReady,
      setType: (next) => {
        setTypeState(next);
        if (next === "pickup") setAreaState(null);
      },
      setArea: (next) => setAreaState(next),
      open: () => setOrderOpen(true),
      close: () => setOrderOpen(false),
    }),
    [type, area, orderOpen, orderReady],
  );

  return (
    <CartContext.Provider value={cartValue}>
      <OrderContext.Provider value={orderValue}>{children}</OrderContext.Provider>
    </CartContext.Provider>
  );
}

export function useCart(): CartState {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within <Providers>");
  return context;
}

export function useOrder(): OrderState {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used within <Providers>");
  return context;
}
