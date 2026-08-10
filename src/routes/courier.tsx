import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { formatPrice, useI18n } from "@/lib/i18n";
import { statusLabel, statusTone, type OrderRow, type OrderStatus } from "@/lib/orders-db";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/courier")({
  head: () => ({
    meta: [
      { title: "Kuryer paneli — FreshMarket" },
      { name: "description", content: "Yetkazib berish uchun buyurtmalarni qabul qiling va holatini yangilang." },
      { property: "og:title", content: "Kuryer paneli — FreshMarket" },
      { property: "og:description", content: "Kuryerlar uchun buyurtmalar ro'yxati." },
    ],
  }),
  component: CourierPage,
});

function CourierPage() {
  const { t, lang } = useI18n();
  const { user, isCourier, loading } = useAuth();
  const queryClient = useQueryClient();

  const ordersQuery = useQuery({
    queryKey: ["courier-orders"],
    enabled: isCourier,
    refetchInterval: 15000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .in("status", ["preparing", "ready", "on_the_way"])
        .order("created_at", { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []) as OrderRow[];
    },
  });

  const update = async (id: string, patch: { status?: string; courier_id?: string | null }) => {
    const { error } = await supabase.from("orders").update(patch).eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    void queryClient.invalidateQueries({ queryKey: ["courier-orders"] });
  };

  if (loading) return <div className="mx-auto max-w-3xl px-4 py-10 text-sm text-muted-foreground">...</div>;

  if (!user || !isCourier) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold">{t("courier.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{user ? t("courier.noAccess") : t("auth.required")}</p>
        {!user && (
          <Link to="/auth" className="mt-4 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
            {t("auth.signIn")}
          </Link>
        )}
      </div>
    );
  }

  const orders = ordersQuery.data ?? [];
  const mine = orders.filter((order) => order.courier_id === user.id);
  const free = orders.filter((order) => !order.courier_id);

  const card = (order: OrderRow, own: boolean) => (
    <div key={order.id} className="surface-card flex flex-col gap-2 p-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-extrabold">#{order.code}</span>
        <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", statusTone[order.status as OrderStatus])}>
          {statusLabel[order.status as OrderStatus]?.[lang] ?? order.status}
        </span>
        <span className="ml-auto text-sm font-extrabold">{formatPrice(order.total, lang)}</span>
      </div>
      <p className="text-sm font-semibold">{order.customer_name} · {order.phone}</p>
      <p className="text-xs text-muted-foreground">{order.address}{order.landmark ? ` · ${order.landmark}` : ""}</p>
      {order.delivery_time && <p className="text-xs text-muted-foreground">🕒 {order.delivery_time}</p>}
      <div className="mt-1 flex flex-wrap gap-2">
        {!own ? (
          <button
            type="button"
            onClick={() => void update(order.id, { courier_id: user.id, status: "on_the_way" })}
            className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
          >
            {t("courier.take")}
          </button>
        ) : (
          <>
            {order.status !== "on_the_way" && (
              <button
                type="button"
                onClick={() => void update(order.id, { courier_id: user.id, status: "on_the_way" })}
                className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
              >
                {statusLabel.on_the_way[lang]}
              </button>
            )}
            <button
              type="button"
              onClick={() => void update(order.id, { courier_id: user.id, status: "delivered" })}
              className="rounded-xl border border-border px-4 py-2 text-xs font-bold"
            >
              {t("courier.delivered")}
            </button>
          </>
        )}
        <a
          href={`tel:${order.phone.replace(/\s/g, "")}`}
          className="rounded-xl border border-border px-4 py-2 text-xs font-bold"
        >
          📞
        </a>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("courier.title")}</h1>

      <h2 className="mt-5 text-sm font-bold text-muted-foreground">{t("courier.mine")} ({mine.length})</h2>
      <div className="mt-2 flex flex-col gap-3">
        {mine.length ? mine.map((order) => card(order, true)) : (
          <p className="text-sm text-muted-foreground">{t("courier.empty")}</p>
        )}
      </div>

      <h2 className="mt-6 text-sm font-bold text-muted-foreground">{t("courier.available")} ({free.length})</h2>
      <div className="mt-2 flex flex-col gap-3">
        {free.length ? free.map((order) => card(order, false)) : (
          <p className="text-sm text-muted-foreground">{t("courier.empty")}</p>
        )}
      </div>
    </div>
  );
}
