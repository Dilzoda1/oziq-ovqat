import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { EmptyState } from "@/components/product";
import { products } from "@/data/catalog";
import { formatPrice, useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Buyurtma berish — FreshMarket" },
      { name: "description", content: "Manzil, to'lov turi va yetkazib berish vaqtini tanlab buyurtma bering." },
      { property: "og:title", content: "Buyurtma berish — FreshMarket" },
      { property: "og:description", content: "Bir necha qadamda buyurtmani rasmiylashtiring." },
    ],
  }),
  component: CheckoutPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(60),
  phone: z.string().trim().min(7).max(20),
  address: z.string().trim().min(4).max(160),
  landmark: z.string().trim().max(120),
  time: z.string().max(40),
});

function CheckoutPage() {
  const { t, lang } = useI18n();
  const { cart, totals, placeOrder } = useStore();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", landmark: "", time: "" });
  const [payment, setPayment] = useState("cash");
  const [deliveryType, setDeliveryType] = useState("standard");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <EmptyState emoji="🛒" title={t("cart.empty")} ctaLabel={t("cart.emptyCta")} ctaTo="/products" />
      </div>
    );
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    const order = placeOrder({ ...parsed.data, payment, deliveryType });
    if (user) {
      void (async () => {
        const { data, error } = await supabase
          .from("orders")
          .insert({
            user_id: user.id,
            customer_name: parsed.data.name,
            phone: parsed.data.phone,
            address: parsed.data.address,
            landmark: parsed.data.landmark,
            delivery_time: parsed.data.time,
            payment,
            delivery_type: deliveryType,
            subtotal: totals.subtotal,
            delivery_fee: totals.delivery,
            discount: totals.discount,
            total: totals.total,
          })
          .select("id")
          .single();
        if (error || !data) return;
        const items = order.lines.flatMap((line) => {
          const product = products.find((item) => item.id === line.id);
          return product
            ? [{
                order_id: data.id,
                product_id: product.id,
                name: product.name.uz,
                emoji: product.emoji,
                price: product.price,
                qty: line.qty,
              }]
            : [];
        });
        if (items.length) await supabase.from("order_items").insert(items);
      })();
    }
    navigate({ to: "/orders/$orderId", params: { orderId: order.id }, search: { new: true } });
  };

  const field = (key: keyof typeof form, label: string, placeholder: string) => (
    <label className="flex flex-col gap-1 text-xs font-semibold text-muted-foreground">
      {label}
      <input
        value={form[key]}
        onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))}
        placeholder={placeholder}
        className={cn(
          "rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary",
          errors[key] && "border-destructive",
        )}
      />
    </label>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("checkout.title")}</h1>

      <form onSubmit={submit} className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-4">
          <section className="surface-card grid gap-3 p-4 sm:grid-cols-2">
            <h2 className="text-sm font-bold sm:col-span-2">{t("checkout.customer")}</h2>
            {field("name", t("checkout.name"), "Aziz Karimov")}
            {field("phone", t("checkout.phone"), "+998 90 123 45 67")}
            <div className="sm:col-span-2">{field("address", t("checkout.address"), "Chilonzor 12-kvartal, 4-uy")}</div>
            {field("landmark", t("checkout.landmark"), "Metro yonida")}
            {field("time", t("checkout.time"), "18:00 - 19:00")}
          </section>

          <section className="surface-card p-4">
            <h2 className="text-sm font-bold">{t("checkout.payment")}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: "cash", label: t("checkout.cash") },
                { id: "card", label: t("checkout.card") },
                { id: "online", label: t("checkout.online") },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPayment(option.id)}
                  className={cn(
                    "rounded-xl border border-border px-4 py-2 text-sm font-semibold",
                    payment === option.id && "border-primary bg-primary-soft",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </section>

          <section className="surface-card p-4">
            <h2 className="text-sm font-bold">{t("checkout.deliveryType")}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: "standard", label: t("checkout.standard") },
                { id: "express", label: t("checkout.express") },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDeliveryType(option.id)}
                  className={cn(
                    "rounded-xl border border-border px-4 py-2 text-sm font-semibold",
                    deliveryType === option.id && "border-primary bg-primary-soft",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="surface-card h-fit p-4 lg:sticky lg:top-28">
          <h2 className="text-sm font-bold">{t("checkout.summary")}</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {cart.map((line) => {
              const product = products.find((item) => item.id === line.id);
              if (!product) return null;
              return (
                <li key={line.id} className="flex justify-between gap-2">
                  <span className="min-w-0 truncate text-muted-foreground">
                    {product.emoji} {product.name[lang]} × {line.qty}
                  </span>
                  <span className="shrink-0 font-semibold">{(product.price * line.qty).toLocaleString("ru-RU")}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex justify-between border-t border-border pt-3">
            <span className="font-bold">{t("cart.total")}</span>
            <span className="font-extrabold">{formatPrice(totals.total, lang)}</span>
          </div>
          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
          >
            {t("checkout.submit")}
          </button>
        </aside>
      </form>
    </div>
  );
}
