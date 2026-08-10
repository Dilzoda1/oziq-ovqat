import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const claimAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { claimAdminImpl } = await import("./roles.server");
    return claimAdminImpl(context.userId);
  });

export const listStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { listStaffImpl } = await import("./roles.server");
    return listStaffImpl(context.userId);
  });

export const setRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z
      .object({
        targetId: z.string().uuid(),
        role: z.enum(["admin", "courier", "customer"]),
        enabled: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ context, data }) => {
    const { setRoleImpl } = await import("./roles.server");
    return setRoleImpl(context.userId, data.targetId, data.role, data.enabled);
  });
