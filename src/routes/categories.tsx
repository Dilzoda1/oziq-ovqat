import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Kategoriyalar — FreshMarket" },
      { name: "description", content: "Non, sut, go'sht, sabzavot, meva va boshqa oziq-ovqat kategoriyalari." },
      { property: "og:title", content: "Kategoriyalar — FreshMarket" },
      { property: "og:description", content: "Mahsulot kategoriyalarini ko'rib chiqing." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("nav.categories")}</h1>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => {
          const count = products.filter((product) => product.categoryId === category.id).length;
          return (
            <Link
              key={category.id}
              to="/products"
              search={{ cat: category.id }}
              className="surface-card flex items-center gap-3 p-4 transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-2xl">
                {category.emoji}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold">{category.name[lang]}</span>
                <span className="text-xs text-muted-foreground">{count} ta</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
