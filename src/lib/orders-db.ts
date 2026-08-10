import type { Lang } from "@/lib/i18n";

export const ORDER_STATUSES = ["new", "preparing", "ready", "on_the_way", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const statusLabel: Record<OrderStatus, Record<Lang, string>> = {
  new: { uz: "Yangi", ru: "Новый", en: "New" },
  preparing: { uz: "Tayyorlanmoqda", ru: "Готовится", en: "Preparing" },
  ready: { uz: "Yig'ildi", ru: "Собран", en: "Ready" },
  on_the_way: { uz: "Yo'lda", ru: "В пути", en: "On the way" },
  delivered: { uz: "Yetkazildi", ru: "Доставлен", en: "Delivered" },
  cancelled: { uz: "Bekor qilindi", ru: "Отменён", en: "Cancelled" },
};

export const statusTone: Record<OrderStatus, string> = {
  new: "bg-primary-soft text-foreground",
  preparing: "bg-warning text-warning-foreground",
  ready: "bg-accent text-accent-foreground",
  on_the_way: "bg-primary text-primary-foreground",
  delivered: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive text-destructive-foreground",
};

export type OrderRow = {
  id: string;
  code: string;
  user_id: string | null;
  courier_id: string | null;
  customer_name: string;
  phone: string;
  address: string;
  landmark: string | null;
  delivery_time: string | null;
  payment: string;
  delivery_type: string;
  subtotal: number;
  delivery_fee: number;
  discount: number;
  total: number;
  status: string;
  created_at: string;
};
