import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { EmptyState, ProductGrid } from "@/components/product";
import { categories, products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Search = { q?: string | undefined; cat?: string | undefined; sort?: string | undefined };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    q: typeof search["q"] === "string" ? search["q"] : undefined,
    cat: typeof search["cat"] === "string" ? search["cat"] : undefined,
    sort: typeof search["sort"] === "string" ? search["sort"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Mahsulotlar — FreshMarket" },
      { name: "description", content: "Barcha oziq-ovqat mahsulotlari: qidiruv, kategoriya va narx bo'yicha filtr." },
      { property: "og:title", content: "Mahsulotlar — FreshMarket" },
      { property: "og:description", content: "Kategoriya, narx va reyting bo'yicha mahsulot tanlang." },
    ],
  }),
  component: ProductsPage,
});

const sortOptions = [
  { id: "popular", key: "sort.popular" },
  { id: "cheap", key: "sort.cheap" },
  { id: "expensive", key: "sort.expensive" },
  { id: "rating", key: "sort.rating" },
];

function ProductsPage() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });

  const [query, setQuery] = useState(search.q ?? "");
  const [debounced, setDebounced] = useState(search.q ?? "");
  const [maxPrice, setMaxPrice] = useState(150000);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 250);
    return () => clearTimeout(id);
  }, [query]);

  useEffect(() => {
    setQuery(search.q ?? "");
  }, [search.q]);

  const cat = search.cat ?? "all";
  const sort = search.sort ?? "popular";

  const results = useMemo(() => {
    const needle = debounced.trim().toLowerCase();
    let list = products.filter((product) => {
      const matchesText =
        !needle ||
        Object.values(product.name).some((name) => name.toLowerCase().includes(needle)) ||
        categories
          .find((category) => category.id === product.categoryId)
          ?.name[lang].toLowerCase()
          .includes(needle);
      const matchesCat = cat === "all" || product.categoryId === cat;
      return matchesText && matchesCat && product.price <= maxPrice;
    });
    list = [...list].sort((a, b) => {
      if (sort === "cheap") return a.price - b.price;
      if (sort === "expensive") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.popularity - a.popularity;
    });
    return list;
  }, [debounced, cat, sort, maxPrice, lang]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("nav.products")}</h1>

      <div className="surface-card mt-4 flex flex-col gap-4 p-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("search.placeholder")}
          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate({ search: (prev: Search) => ({ ...prev, cat: undefined }) })}
            className={cn(
              "rounded-full border border-border px-3 py-1.5 text-xs font-semibold",
              cat === "all" && "border-primary bg-primary-soft",
            )}
          >
            {t("home.all")}
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => navigate({ search: (prev: Search) => ({ ...prev, cat: category.id }) })}
              className={cn(
                "rounded-full border border-border px-3 py-1.5 text-xs font-semibold",
                cat === category.id && "border-primary bg-primary-soft",
              )}
            >
              {category.emoji} {category.name[lang]}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs font-semibold text-muted-foreground">
            {t("filter.price")}: {maxPrice.toLocaleString("ru-RU")}
            <input
              type="range"
              min={4000}
              max={150000}
              step={1000}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="accent-primary"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-muted-foreground">
            {t("filter.sort")}
            <select
              value={sort}
              onChange={(event) => navigate({ search: (prev: Search) => ({ ...prev, sort: event.target.value }) })}
              className="rounded-xl border border-input bg-background px-3 py-2 text-sm font-medium text-foreground outline-none focus:border-primary"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {t(option.key)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6">
        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <EmptyState emoji="🔍" title={t("search.empty")} hint={t("search.emptyHint")} />
        )}
      </div>
    </div>
  );
}
