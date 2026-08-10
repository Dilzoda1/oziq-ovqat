import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type Role = "admin" | "courier" | "customer";

export async function claimAdminImpl(userId: string) {
  const { count, error } = await supabaseAdmin
    .from("user_roles")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  if (error) throw new Error(error.message);
  if ((count ?? 0) > 0) return { granted: false, reason: "admin_exists" as const };
  const { error: insertError } = await supabaseAdmin.from("user_roles").insert({ user_id: userId, role: "admin" });
  if (insertError) throw new Error(insertError.message);
  return { granted: true, reason: null };
}

async function assertAdmin(userId: string) {
  const { data, error } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Forbidden");
}

export async function listStaffImpl(userId: string) {
  await assertAdmin(userId);
  const [{ data: profiles, error }, { data: roles, error: rolesError }] = await Promise.all([
    supabaseAdmin.from("profiles").select("id, full_name, phone, created_at").order("created_at", { ascending: false }),
    supabaseAdmin.from("user_roles").select("user_id, role"),
  ]);
  if (error) throw new Error(error.message);
  if (rolesError) throw new Error(rolesError.message);
  return (profiles ?? []).map((profile) => ({
    ...profile,
    roles: (roles ?? []).filter((row) => row.user_id === profile.id).map((row) => row.role as Role),
  }));
}

export async function setRoleImpl(userId: string, targetId: string, role: Role, enabled: boolean) {
  await assertAdmin(userId);
  if (!enabled) {
    if (targetId === userId && role === "admin") throw new Error("Cannot remove your own admin role");
    const { error } = await supabaseAdmin.from("user_roles").delete().eq("user_id", targetId).eq("role", role);
    if (error) throw new Error(error.message);
    return { ok: true };
  }
  const { error } = await supabaseAdmin.from("user_roles").upsert(
    { user_id: targetId, role },
    { onConflict: "user_id,role" },
  );
  if (error) throw new Error(error.message);
  return { ok: true };
}
