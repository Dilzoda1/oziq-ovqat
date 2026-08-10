import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Aloqa — FreshMarket" },
      { name: "description", content: "FreshMarket bilan bog'laning: telefon, ish vaqti va manzil." },
      { property: "og:title", content: "Aloqa — FreshMarket" },
      { property: "og:description", content: "Savollaringiz bo'lsa biz bilan bog'laning." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">{t("contact.title")}</h1>
      <div className="mt-4 flex flex-col gap-3">
        <div className="surface-card p-4">
          <p className="text-xs text-muted-foreground">Telefon</p>
          <a href="tel:+998712000000" className="text-lg font-bold text-primary">
            +998 71 200 00 00
          </a>
        </div>
        <div className="surface-card p-4">
          <p className="text-xs text-muted-foreground">Ish vaqti</p>
          <p className="text-lg font-bold">08:00 – 22:00</p>
        </div>
        <div className="surface-card p-4">
          <p className="text-xs text-muted-foreground">Manzil</p>
          <p className="text-lg font-bold">Toshkent, Chilonzor tumani</p>
        </div>
      </div>
    </div>
  );
}
