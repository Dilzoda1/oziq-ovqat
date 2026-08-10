import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, products, promoCodes } from "@/data/catalog";

export type CartLine = { id: string; qty: number };

export type Order = {
  id: string;
  createdAt: number;
  name: string;
  phone: string;
  address: string;
  landmark: string;
  time: string;
  payment: string;
  deliveryType: string;
  lines: CartLine[];
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
  status: 1 | 2 | 3 | 4 | 5;
};

type Ctx = {
  cart: CartLine[];
  favorites: string[];
  orders: Order[];
  promo: string | null;
  addToCart: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  placeOrder: (info: Omit<Order, "id" | "createdAt" | "lines" | "subtotal" | "delivery" | "discount" | "total" | "status">) => Order;
  totals: { subtotal: number; delivery: number; discount: number; total: number; count: number };
};

const StoreContext = createContext<Ctx | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [promo, setPromo] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(load<CartLine[]>("cart", []));
    setFavorites(load<string[]>("favorites", []));
    setOrders(load<Order[]>("orders", []));
    setPromo(load<string | null>("promo", null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem("promo", JSON.stringify(promo));
  }, [promo, hydrated]);

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? sum + product.price * line.qty : sum;
    }, 0);
    const rule = promo ? promoCodes[promo] : undefined;
    const discount = rule && subtotal >= rule.minTotal ? Math.round((subtotal * rule.percent) / 100) : 0;
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
    return {
      subtotal,
      delivery,
      discount,
      total: Math.max(0, subtotal - discount) + delivery,
      count: cart.reduce((n, line) => n + line.qty, 0),
    };
  }, [cart, promo]);

  const value: Ctx = {
    cart,
    favorites,
    orders,
    promo,
    totals,
    addToCart: (id, qty = 1) =>
      setCart((prev) => {
        const existing = prev.find((line) => line.id === id);
        if (existing) return prev.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
        return [...prev, { id, qty }];
      }),
    setQty: (id, qty) =>
      setCart((prev) => (qty <= 0 ? prev.filter((line) => line.id !== id) : prev.map((line) => (line.id === id ? { ...line, qty } : line)))),
    removeFromCart: (id) => setCart((prev) => prev.filter((line) => line.id !== id)),
    clearCart: () => setCart([]),
    toggleFavorite: (id) =>
      setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])),
    applyPromo: (code) => {
      const normalized = code.trim().toUpperCase();
      if (promoCodes[normalized]) {
        setPromo(normalized);
        return true;
      }
      return false;
    },
    clearPromo: () => setPromo(null),
    placeOrder: (info) => {
      const order: Order = {
        ...info,
        id: String(1000 + Math.floor(Math.random() * 9000)),
        createdAt: Date.now(),
        lines: cart,
        subtotal: totals.subtotal,
        delivery: totals.delivery,
        discount: totals.discount,
        total: totals.total,
        status: 1,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setPromo(null);
      return order;
    },
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
