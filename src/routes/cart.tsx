import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/product";
import { products } from "@/data/catalog";
import { formatPrice, useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Savatcha — FreshMarket" },
      { name: "description", content: "Savatchangizdagi mahsulotlar, yetkazib berish narxi va umumiy summa." },
      { property: "og:title", content: "Savatcha — FreshMarket" },
      { property: "og:description", content: "Buyurtmangizni bir necha soniyada rasmiylashtiring." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { t, lang } = useI18n();
  const { cart, setQty, removeFromCart, totals, applyPromo, promo, clearPromo } = useStore();
  const [code, setCode] = useState("");

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <EmptyState emoji="🛒" title={t("cart.empty")} ctaLabel={t("cart.emptyCta")} ctaTo="/products" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("cart.title")}</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-3">
          {cart.map((line) => {
            const product = products.find((item) => item.id === line.id);
            if (!product) return null;
            return (
              <div key={line.id} className="surface-card flex items-center gap-3 p-3">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-primary-soft text-3xl">
                  {product.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{product.name[lang]}</p>
                  <p className="text-xs text-muted-foreground">{product.unit[lang]}</p>
                  <p className="mt-1 text-sm font-extrabold">{formatPrice(product.price * line.qty, lang)}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    aria-label="-"
                    onClick={() => setQty(line.id, line.qty - 1)}
                    className="grid h-8 w-8 place-items-center rounded-lg bg-muted"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{line.qty}</span>
                  <button
                    aria-label="+"
                    onClick={() => setQty(line.id, Math.min(product.stock, line.qty + 1))}
                    className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    aria-label="delete"
                    onClick={() => removeFromCart(line.id)}
                    className="ml-1 grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="surface-card h-fit p-4 lg:sticky lg:top-28">
          <div className="flex gap-2">
            <input
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder={t("cart.promo")}
              className="min-w-0 flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            />
            <button
              onClick={() => {
                if (applyPromo(code)) toast.success(`${t("cart.discount")} ✅`);
                else toast.error(t("error.title"));
              }}
              className="shrink-0 rounded-xl bg-secondary px-3 py-2 text-sm font-semibold"
            >
              {t("cart.apply")}
            </button>
          </div>
          {promo && (
            <button onClick={clearPromo} className="mt-2 text-xs font-semibold text-destructive">
              {promo} ✕
            </button>
          )}

          <dl className="mt-4 flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.subtotal")}</dt>
              <dd className="font-semibold">{formatPrice(totals.subtotal, lang)}</dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-primary">
                <dt>{t("cart.discount")}</dt>
                <dd className="font-semibold">−{formatPrice(totals.discount, lang)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.delivery")}</dt>
              <dd className="font-semibold">
                {totals.delivery === 0 ? t("cart.free") : formatPrice(totals.delivery, lang)}
              </dd>
            </div>
            <div className="mt-2 flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-bold">{t("cart.total")}</dt>
              <dd className="font-extrabold">{formatPrice(totals.total, lang)}</dd>
            </div>
          </dl>

          <Link
            to="/checkout"
            className="mt-4 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground"
          >
            {t("cart.checkout")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
