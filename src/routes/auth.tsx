import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Kirish va ro'yxatdan o'tish — FreshMarket" },
      { name: "description", content: "FreshMarket hisobingizga kiring yoki yangi hisob yarating." },
      { property: "og:title", content: "Kirish — FreshMarket" },
      { property: "og:description", content: "Buyurtmalaringizni saqlash uchun hisobingizga kiring." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { t } = useI18n();
  const { user, signIn, signUp, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [form, setForm] = useState({ email: "", password: "", fullName: "" });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!loading && user) void navigate({ to: "/orders" });
  }, [loading, user, navigate]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    if (mode === "in") {
      const { error } = await signIn(form.email.trim(), form.password);
      if (error) toast.error(error);
    } else {
      const { error, confirm } = await signUp(form.email.trim(), form.password, form.fullName.trim());
      if (error) toast.error(error);
      else if (confirm) {
        // Supabase loyihasida "Confirm email" hali yoqilgan bo'lsa, foydalanuvchini
        // xabardor qilamiz. Buni butunlay olib tashlash uchun Supabase dashboard'da
        // Authentication → Providers → Email → "Confirm email" ni o'chiring.
        setSent(true);
        toast.success(t("auth.checkEmail"));
      } else {
        toast.success(t("auth.signUp"));
        void navigate({ to: "/orders" });
      }
    }
    setBusy(false);
  };

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <label className="flex flex-col gap-1 text-xs font-semibold text-muted-foreground">
      {label}
      <input
        type={type}
        value={form[key]}
        required
        onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))}
        className="rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
      />
    </label>
  );

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-2xl font-extrabold">{mode === "in" ? t("auth.signIn") : t("auth.signUp")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{t("auth.sub")}</p>

      <div className="mt-4 flex rounded-xl bg-muted p-1">
        {(["in", "up"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={cn(
              "flex-1 rounded-lg px-3 py-2 text-sm font-bold transition-colors",
              mode === id ? "bg-card shadow-sm" : "text-muted-foreground",
            )}
          >
            {id === "in" ? t("auth.signIn") : t("auth.signUp")}
          </button>
        ))}
      </div>

      {sent ? (
        <div className="surface-card mt-4 p-5 text-center text-sm">
          <span className="text-4xl">📬</span>
          <p className="mt-2 font-semibold">{t("auth.checkEmail")}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="surface-card mt-4 flex flex-col gap-3 p-5">
          {mode === "up" && field("fullName", t("checkout.name"))}
          {field("email", "Email", "email")}
          {field("password", t("auth.password"), "password")}
          <button
            type="submit"
            disabled={busy}
            className="mt-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "..." : mode === "in" ? t("auth.signIn") : t("auth.signUp")}
          </button>
        </form>
      )}
    </div>
  );
}
