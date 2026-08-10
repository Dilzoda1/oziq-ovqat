import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Biz haqimizda — FreshMarket" },
      { name: "description", content: "FreshMarket — Toshkentdagi onlayn oziq-ovqat do'koni, tez va ishonchli yetkazib berish." },
      { property: "og:title", content: "Biz haqimizda — FreshMarket" },
      { property: "og:description", content: "Yangi mahsulotlar, tez yetkazib berish, halol narxlar." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">{t("about.title")}</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t("hero.sub")}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { emoji: "🚴", value: "30 min", label: "Express" },
          { emoji: "🥬", value: "500+", label: "Products" },
          { emoji: "⭐", value: "4.9", label: "Rating" },
        ].map((item) => (
          <div key={item.label} className="surface-card p-4 text-center">
            <span className="text-2xl">{item.emoji}</span>
            <p className="mt-1 text-lg font-extrabold">{item.value}</p>
            <p className="text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
