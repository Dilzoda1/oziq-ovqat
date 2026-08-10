import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-grocery.jpg";
import { ProductGrid } from "@/components/product";
import { categories, products } from "@/data/catalog";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FreshMarket — onlayn oziq-ovqat do'koni" },
      {
        name: "description",
        content: "Yangi non, sut, go'sht, meva va sabzavotlar 30 daqiqada uyingizgacha yetkaziladi.",
      },
      { property: "og:title", content: "FreshMarket — onlayn oziq-ovqat do'koni" },
      { property: "og:description", content: "Yangi mahsulotlar 30 daqiqada eshigingizda." },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useI18n();
  const popular = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 10);
  const deals = products.filter((product) => product.oldPrice).slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <section className="surface-card grid gap-6 overflow-hidden p-6 md:grid-cols-2 md:items-center md:p-10">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-foreground">
            {t("hero.badge")}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{t("hero.title")}</h1>
          <p className="text-sm text-muted-foreground md:text-base">{t("hero.sub")}</p>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/products"
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              {t("hero.cta")}
            </Link>
            <Link to="/promos" className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground">
              {t("hero.cta2")}
            </Link>
          </div>
        </div>
        <img
          src={heroImage}
          alt="Yangi oziq-ovqat mahsulotlari"
          width={1600}
          height={1000}
          className="rounded-2xl object-cover"
        />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-extrabold">{t("home.categories")}</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/products"
              search={{ cat: category.id }}
              className="surface-card flex flex-col items-center gap-1 p-3 text-center transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <span className="text-2xl" aria-hidden>
                {category.emoji}
              </span>
              <span className="text-[11px] font-semibold leading-tight">{category.name[lang]}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{t("home.deals")}</h2>
          <Link to="/promos" className="text-sm font-semibold text-primary">
            {t("common.viewAll")}
          </Link>
        </div>
        <ProductGrid products={deals} />
      </section>

      <section className="mt-10">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">{t("home.popular")}</h2>
          <Link to="/products" className="text-sm font-semibold text-primary">
            {t("common.viewAll")}
          </Link>
        </div>
        <ProductGrid products={popular} />
      </section>
    </div>
  );
}
