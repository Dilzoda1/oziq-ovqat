import { Link } from "@tanstack/react-router";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { discountPercent, LOW_STOCK_THRESHOLD, type Product } from "@/data/catalog";
import { formatPrice, useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useI18n();
  const { addToCart, setQty, cart, favorites, toggleFavorite } = useStore();
  const line = cart.find((item) => item.id === product.id);
  const isFav = favorites.includes(product.id);
  const out = product.stock <= 0;
  const low = !out && product.stock <= LOW_STOCK_THRESHOLD;
  const off = discountPercent(product);

  return (
    <article className="group surface-card flex flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="relative flex aspect-square items-center justify-center bg-primary-soft/60">
        <span className="text-6xl transition-transform duration-200 group-hover:scale-110" aria-hidden>
          {product.emoji}
        </span>
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
            −{off}%
          </span>
        )}
        {out && (
          <span className="absolute inset-x-3 bottom-3 rounded-lg bg-destructive/90 px-2 py-1 text-center text-xs font-semibold text-destructive-foreground">
            {t("product.out")}
          </span>
        )}
        {low && (
          <span className="absolute inset-x-3 bottom-3 rounded-lg bg-warning px-2 py-1 text-center text-xs font-semibold text-warning-foreground">
            {t("product.low")} · {product.stock} {t("product.pcs")}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={t("nav.favorites")}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 text-muted-foreground shadow-sm transition-colors hover:text-destructive"
        >
          <Heart className={cn("h-4 w-4", isFav && "fill-destructive text-destructive")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
          <span className="ml-auto">{product.unit[lang]}</span>
        </div>
        <h3 className="line-clamp-2 text-sm font-bold leading-snug">{product.name[lang]}</h3>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-base font-extrabold">{formatPrice(product.price, lang)}</span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">{product.oldPrice.toLocaleString("ru-RU")}</span>
          )}
        </div>

        {out ? (
          <button
            disabled
            className="mt-2 w-full cursor-not-allowed rounded-xl bg-muted px-3 py-2.5 text-sm font-semibold text-muted-foreground"
          >
            {t("product.out")}
          </button>
        ) : line ? (
          <div className="mt-2 flex items-center justify-between rounded-xl bg-primary-soft px-2 py-1.5">
            <button
              type="button"
              aria-label="-"
              onClick={() => setQty(product.id, line.qty - 1)}
              className="grid h-8 w-8 place-items-center rounded-lg bg-card text-foreground shadow-sm"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold">{line.qty}</span>
            <button
              type="button"
              aria-label="+"
              onClick={() => setQty(product.id, Math.min(product.stock, line.qty + 1))}
              className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              addToCart(product.id);
              toast.success(`${product.name[lang]} — ${t("cart.title")}`);
            }}
            className="mt-2 w-full rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("product.add")}
          </button>
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export function EmptyState({
  emoji,
  title,
  hint,
  ctaLabel,
  ctaTo,
}: {
  emoji: string;
  title: string;
  hint?: string;
  ctaLabel?: string;
  ctaTo?: string;
}) {
  return (
    <div className="surface-card mx-auto flex max-w-md flex-col items-center gap-3 px-6 py-14 text-center">
      <span className="text-5xl" aria-hidden>
        {emoji}
      </span>
      <h2 className="text-lg font-bold">{title}</h2>
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      {ctaLabel && ctaTo && (
        <Link
          to={ctaTo}
          className="mt-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
