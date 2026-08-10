import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { formatPrice, useI18n } from "@/lib/i18n";
import { ORDER_STATUSES, statusLabel, statusTone, type OrderRow, type OrderStatus } from "@/lib/orders-db";
import { claimAdmin, listStaff, setRole } from "@/lib/roles.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin panel — FreshMarket" },
      { name: "description", content: "Buyurtmalar, kuryerlar va statistika boshqaruvi." },
      { property: "og:title", content: "Admin panel — FreshMarket" },
      { property: "og:description", content: "FreshMarket do'konini boshqarish paneli." },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { t, lang } = useI18n();
  const { user, isAdmin, loading, refreshRoles } = useAuth();
  const queryClient = useQueryClient();
  const claim = useServerFn(claimAdmin);
  const staffFn = useServerFn(listStaff);
  const roleFn = useServerFn(setRole);
  const [tab, setTab] = useState<"orders" | "staff">("orders");
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const ordersQuery = useQuery({
    queryKey: ["admin-orders"],
    enabled: isAdmin,
    refetchInterval: 15000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return (data ?? []) as OrderRow[];
    },
  });

  const staffQuery = useQuery({
    queryKey: ["admin-staff"],
    enabled: isAdmin && tab === "staff",
    queryFn: () => staffFn({ data: undefined as never }),
  });

  const orders = ordersQuery.data ?? [];
  const stats = useMemo(() => {
    const active = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));
    const delivered = orders.filter((o) => o.status === "delivered");
    const revenue = delivered.reduce((sum, o) => sum + o.total, 0);
    return {
      total: orders.length,
      active: active.length,
      delivered: delivered.length,
      revenue,
      avg: delivered.length ? Math.round(revenue / delivered.length) : 0,
    };
  }, [orders]);

  const couriers = (staffQuery.data ?? []).filter((person) => person.roles.includes("courier"));

  const updateOrder = async (id: string, patch: { status?: string; courier_id?: string | null }) => {
    const { error } = await supabase.from("orders").update(patch).eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    void queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-muted-foreground">...</div>;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold">{t("admin.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("auth.required")}</p>
        <Link to="/auth" className="mt-4 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
          {t("auth.signIn")}
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold">{t("admin.title")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("admin.noAccess")}</p>
        <button
          type="button"
          onClick={async () => {
            try {
              const result = await claim({ data: undefined as never });
              if (result.granted) {
                await refreshRoles();
                toast.success(t("admin.claimed"));
              } else toast.error(t("admin.claimTaken"));
            } catch (error) {
              toast.error(String((error as Error).message ?? error));
            }
          }}
          className="mt-4 rounded-xl border border-border px-5 py-2.5 text-sm font-bold"
        >
          {t("admin.claim")}
        </button>
      </div>
    );
  }

  const visible = filter === "all" ? orders : orders.filter((order) => order.status === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold">{t("admin.title")}</h1>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { label: t("admin.statOrders"), value: String(stats.total) },
          { label: t("admin.statActive"), value: String(stats.active) },
          { label: t("admin.statDelivered"), value: String(stats.delivered) },
          { label: t("admin.statRevenue"), value: formatPrice(stats.revenue, lang) },
          { label: t("admin.statAvg"), value: formatPrice(stats.avg, lang) },
        ].map((card) => (
          <div key={card.label} className="surface-card p-4">
            <p className="text-xs font-semibold text-muted-foreground">{card.label}</p>
            <p className="mt-1 text-lg font-extrabold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        {(["orders", "staff"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-bold",
              tab === id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {id === "orders" ? t("admin.orders") : t("admin.staff")}
          </button>
        ))}
      </div>

      {tab === "orders" ? (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["all", ...ORDER_STATUSES] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={cn(
                  "rounded-full border border-border px-3 py-1.5 text-xs font-bold",
                  filter === id && "border-primary bg-primary-soft",
                )}
              >
                {id === "all" ? t("home.all") : statusLabel[id][lang]}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {visible.map((order) => (
              <div key={order.id} className="surface-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold">#{order.code}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", statusTone[order.status as OrderStatus])}>
                      {statusLabel[order.status as OrderStatus]?.[lang] ?? order.status}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold">{order.customer_name} · {order.phone}</p>
                  <p className="truncate text-xs text-muted-foreground">{order.address}</p>
                  <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleString("ru-RU")}</p>
                </div>
                <div className="text-sm font-extrabold lg:w-32">{formatPrice(order.total, lang)}</div>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={order.status}
                    onChange={(event) => void updateOrder(order.id, { status: event.target.value })}
                    className="rounded-xl border border-input bg-background px-3 py-2 text-xs font-semibold"
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {statusLabel[status][lang]}
                      </option>
                    ))}
                  </select>
                  <select
                    value={order.courier_id ?? ""}
                    onChange={(event) => void updateOrder(order.id, { courier_id: event.target.value || null })}
                    onFocus={() => setTab((prev) => prev)}
                    className="rounded-xl border border-input bg-background px-3 py-2 text-xs font-semibold"
                  >
                    <option value="">{t("admin.noCourier")}</option>
                    {couriers.map((person) => (
                      <option key={person.id} value={person.id}>
                        {person.full_name ?? person.id.slice(0, 8)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
            {!visible.length && <p className="py-10 text-center text-sm text-muted-foreground">{t("search.empty")}</p>}
          </div>
        </>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {(staffQuery.data ?? []).map((person) => (
            <div key={person.id} className="surface-card flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{person.full_name ?? "—"}</p>
                <p className="truncate text-xs text-muted-foreground">{person.phone ?? person.id}</p>
              </div>
              {(["admin", "courier"] as const).map((role) => {
                const active = person.roles.includes(role);
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={async () => {
                      try {
                        await roleFn({ data: { targetId: person.id, role, enabled: !active } });
                        void queryClient.invalidateQueries({ queryKey: ["admin-staff"] });
                      } catch (error) {
                        toast.error(String((error as Error).message ?? error));
                      }
                    }}
                    className={cn(
                      "rounded-full border border-border px-3 py-1.5 text-xs font-bold",
                      active && "border-primary bg-primary-soft",
                    )}
                  >
                    {role === "admin" ? t("admin.roleAdmin") : t("admin.roleCourier")}
                  </button>
                );
              })}
            </div>
          ))}
          {!staffQuery.data?.length && <p className="py-10 text-center text-sm text-muted-foreground">...</p>}
        </div>
      )}
    </div>
  );
}
