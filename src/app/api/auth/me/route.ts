import { createRouteSupabaseClient } from "@/lib/supabase/route";
import { toAuthUser } from "@/lib/auth/utils";
import { authRouteErrorResponse } from "@/lib/auth/route-helpers";

export async function GET() {
  try {
    const { supabase, json } = await createRouteSupabaseClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return json({ error: "Not authenticated." }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("users")
      .select("role, full_name, whatsapp_phone")
      .eq("id", user.id)
      .maybeSingle<{
        role: "customer" | "admin";
        full_name: string | null;
        whatsapp_phone: string | null;
      }>();

    return json({
      user: {
        ...toAuthUser(user),
        fullName: profile?.full_name ?? toAuthUser(user).fullName,
        role: profile?.role ?? "customer",
        whatsappPhone: profile?.whatsapp_phone ?? null,
      },
    });
  } catch (error) {
    return authRouteErrorResponse(error);
  }
}
