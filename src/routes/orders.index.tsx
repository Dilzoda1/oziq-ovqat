import { createFileRoute, Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/product";
import { formatPrice, useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/orders/")({
  head: () => ({
    meta: [
      { title: "Mening buyurtmalarim — FreshMarket" },
      { name: "description", content: "Buyurtmalaringiz tarixi va yetkazib berish holati." },
      { property: "og:title", content: "Mening buyurtmalarim — FreshMarket" },
      { property: "og:description", content: "Buyurtmalaringizni kuzatib boring." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { t, lang } = useI18n();
  const { orders } = useStore();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("nav.profile")}</h1>
      <div className="mt-4 flex flex-col gap-3">
        {orders.length ? (
          orders.map((order) => (
            <Link
              key={order.id}
              to="/orders/$orderId"
              params={{ orderId: order.id }}
              className="surface-card flex items-center justify-between gap-3 p-4"
            >
              <span className="min-w-0">
                <span className="block text-sm font-bold">#{order.id}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(order.createdAt).toLocaleString("ru-RU")}
                </span>
              </span>
              <span className="shrink-0 text-sm font-extrabold">{formatPrice(order.total, lang)}</span>
            </Link>
          ))
        ) : (
          <EmptyState emoji="📦" title={t("cart.empty")} ctaLabel={t("cart.emptyCta")} ctaTo="/products" />
        )}
      </div>
    </div>
  );
}
