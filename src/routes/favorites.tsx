import { createFileRoute } from "@tanstack/react-router";
import { EmptyState, ProductGrid } from "@/components/product";
import { products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "Sevimlilar — FreshMarket" },
      { name: "description", content: "Sevimli mahsulotlaringizni saqlang va bir bosishda savatchaga qo'shing." },
      { property: "og:title", content: "Sevimlilar — FreshMarket" },
      { property: "og:description", content: "Yoqtirgan mahsulotlaringiz ro'yxati." },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { t } = useI18n();
  const { favorites } = useStore();
  const list = products.filter((product) => favorites.includes(product.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("fav.title")}</h1>
      <div className="mt-4">
        {list.length ? (
          <ProductGrid products={list} />
        ) : (
          <EmptyState emoji="❤️" title={t("fav.empty")} ctaLabel={t("cart.emptyCta")} ctaTo="/products" />
        )}
      </div>
    </div>
  );
}
