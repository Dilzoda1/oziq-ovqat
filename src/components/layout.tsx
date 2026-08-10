import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart, Home, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useI18n, type Lang } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", key: "nav.home" },
  { to: "/products", key: "nav.products" },
  { to: "/categories", key: "nav.categories" },
  { to: "/promos", key: "nav.promos" },
  { to: "/about", key: "nav.about" },
  { to: "/contact", key: "nav.contact" },
] as const;

function LangSwitcher() {
  const { lang, setLang } = useI18n();
  const options: { id: Lang; label: string }[] = [
    { id: "uz", label: "UZ" },
    { id: "ru", label: "RU" },
    { id: "en", label: "EN" },
  ];
  return (
    <div className="flex items-center gap-0.5 rounded-full bg-muted p-0.5">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => setLang(option.id)}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
            lang === option.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const { totals, favorites } = useStore();
  const { user, isAdmin, isCourier, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    navigate({ to: "/products", search: { q: query || undefined } as never });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
        <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-lg">🥬</span>
          <span className="hidden text-lg font-extrabold sm:block">FreshMarket</span>
        </Link>

        <form onSubmit={submit} className="relative min-w-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search.placeholder")}
            className="w-full rounded-xl border border-input bg-background py-2.5 pl-9 pr-3 text-sm outline-none transition-colors focus:border-primary"
          />
        </form>

        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden md:block">
            <LangSwitcher />
          </div>
          <Link to="/favorites" className="relative hidden h-10 w-10 place-items-center rounded-xl hover:bg-muted sm:grid">
            <Heart className="h-5 w-5" />
            {favorites.length > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                {favorites.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-muted">
            <ShoppingCart className="h-5 w-5" />
            {totals.count > 0 && (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {totals.count}
              </span>
            )}
          </Link>
          {user ? (
            <button
              type="button"
              onClick={() => void signOut()}
              className="hidden rounded-xl px-3 py-2 text-xs font-bold text-muted-foreground hover:bg-muted sm:block"
            >
              {t("auth.signOut")}
            </button>
          ) : (
            <Link to="/auth" className="hidden rounded-xl px-3 py-2 text-xs font-bold text-muted-foreground hover:bg-muted sm:block">
              {t("auth.signIn")}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={t("nav.products")}
            className="grid h-10 w-10 place-items-center rounded-xl hover:bg-muted lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav className="mx-auto hidden max-w-7xl gap-1 px-4 pb-2 lg:flex">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              pathname === link.to && "bg-primary-soft text-foreground",
            )}
          >
            {t(link.key)}
          </Link>
        ))}
        {isAdmin && (
          <Link to="/admin" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-primary hover:bg-muted">
            {t("admin.title")}
          </Link>
        )}
        {isCourier && (
          <Link to="/courier" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-primary hover:bg-muted">
            {t("courier.title")}
          </Link>
        )}
      </nav>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {t(link.key)}
            </Link>
          ))}
          <div className="pt-2">
            <LangSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}

export function BottomNav() {
  const { t } = useI18n();
  const { totals } = useStore();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/", icon: Home, key: "nav.home", badge: 0 },
    { to: "/products", icon: Search, key: "nav.search", badge: 0 },
    { to: "/favorites", icon: Heart, key: "nav.favorites", badge: 0 },
    { to: "/cart", icon: ShoppingCart, key: "nav.cart", badge: totals.count },
    { to: "/orders", icon: User, key: "nav.profile", badge: 0 },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur sm:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "relative flex flex-col items-center gap-1 py-2 text-[11px] font-semibold text-muted-foreground",
              pathname === item.to && "text-primary",
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.badge ? (
              <span className="absolute right-[22%] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground">
                {item.badge}
              </span>
            ) : null}
            {t(item.key)}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground">
        <span className="text-base font-extrabold text-foreground">🥬 FreshMarket</span>
        <p>{t("hero.sub")}</p>
        <p className="mt-2">+998 71 200 00 00 · 08:00 – 22:00</p>
      </div>
    </footer>
  );
}
