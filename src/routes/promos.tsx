import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ProductGrid } from "@/components/product";
import { products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/promos")({
  head: () => ({
    meta: [
      { title: "Aksiyalar — FreshMarket" },
      { name: "description", content: "Bugungi chegirmalar va promo-kodlar: sut, olma, non va boshqalar." },
      { property: "og:title", content: "Aksiyalar — FreshMarket" },
      { property: "og:description", content: "Bugungi chegirmalarni qo'ldan boy bermang." },
    ],
  }),
  component: PromosPage,
});

function useCountdown() {
  const [left, setLeft] = useState("--:--:--");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(0, end.getTime() - now.getTime());
      const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      setLeft(`${h}:${m}:${s}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return left;
}

function PromosPage() {
  const { t } = useI18n();
  const left = useCountdown();
  const deals = products.filter((product) => product.oldPrice);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <section className="surface-card flex flex-col gap-3 bg-accent p-6 text-accent-foreground md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">🔥 {t("promo.title")}</h1>
          <p className="mt-1 text-sm opacity-80">
            {t("promo.sub")}: <span className="font-mono text-lg font-bold">{left}</span>
          </p>
        </div>
        <div className="rounded-xl bg-card px-4 py-3 text-sm font-semibold text-foreground">
          WELCOME10 · −10% · min 50 000
        </div>
      </section>

      <div className="mt-6">
        <ProductGrid products={deals} />
      </div>
    </div>
  );
}
