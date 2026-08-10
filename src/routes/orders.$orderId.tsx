import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { EmptyState } from "@/components/product";
import { products } from "@/data/catalog";
import { formatPrice, useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/orders/$orderId")({
  validateSearch: (search: Record<string, unknown>): { new?: boolean | undefined } => ({
    new: search["new"] === true || search["new"] === "true" ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Buyurtma holati — FreshMarket" },
      { name: "description", content: "Buyurtmangiz qaysi bosqichda ekanini real vaqtda kuzating." },
      { property: "og:title", content: "Buyurtma holati — FreshMarket" },
      { property: "og:description", content: "Buyurtma tracking va chek." },
    ],
  }),
  component: OrderPage,
});

function downloadInvoice(text: string, id: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `invoice-${id}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function OrderPage() {
  const { t, lang } = useI18n();
  const { orderId } = Route.useParams();
  const isNew = Route.useSearch().new;
  const { orders } = useStore();
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <EmptyState emoji="📦" title={t("track.notfound")} ctaLabel={t("cart.emptyCta")} ctaTo="/products" />
      </div>
    );
  }

  const steps = [t("track.s1"), t("track.s2"), t("track.s3"), t("track.s4"), t("track.s5")];

  const invoice = [
    `FreshMarket — Invoice #${order.id}`,
    new Date(order.createdAt).toLocaleString("ru-RU"),
    "",
    ...order.lines.map((line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? `${product.name[lang]} x${line.qty} — ${product.price * line.qty}` : "";
    }),
    "",
    `Delivery: ${order.delivery}`,
    `Discount: ${order.discount}`,
    `Total: ${order.total}`,
  ].join("\n");

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      {isNew && (
        <section className="surface-card flex flex-col items-center gap-2 bg-primary-soft p-8 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-7 w-7" />
          </span>
          <h1 className="text-xl font-extrabold">{t("confirm.title")}</h1>
          <p className="text-sm text-muted-foreground">{t("confirm.sub")}</p>
        </section>
      )}

      <section className="surface-card mt-4 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">
            {t("track.title")} · #{order.id}
          </h2>
          <span className="text-sm font-extrabold">{formatPrice(order.total, lang)}</span>
        </div>

        <ol className="mt-5 flex flex-col gap-0">
          {steps.map((step, index) => {
            const done = index < order.status;
            return (
              <li key={step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                      done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span className={cn("h-10 w-0.5", done ? "bg-primary" : "bg-border")} />
                  )}
                </div>
                <span className={cn("pt-1 text-sm font-semibold", !done && "text-muted-foreground")}>{step}</span>
              </li>
            );
          })}
        </ol>

        <dl className="mt-4 grid gap-1 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t("checkout.name")}</dt>
            <dd className="font-semibold">{order.name}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">{t("checkout.phone")}</dt>
            <dd className="font-semibold">{order.phone}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="shrink-0 text-muted-foreground">{t("checkout.address")}</dt>
            <dd className="text-right font-semibold">{order.address}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => downloadInvoice(invoice, order.id)}
            className="rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold"
          >
            {t("confirm.invoice")}
          </button>
          <Link to="/products" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            {t("cart.emptyCta")}
          </Link>
        </div>
      </section>
    </div>
  );
}
