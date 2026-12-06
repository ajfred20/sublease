import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { toAuthUser, type AuthUser } from "@/lib/auth/utils";

export type UserRole = "customer" | "admin";

/**
 * Data Access Layer for the current session.
 *
 * `getUser()` validates the access token with Supabase Auth (rather than
 * trusting a cookie), and `cache` deduplicates the call within a render pass.
 */
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    return toAuthUser(user);
  } catch (error) {
    console.error("[auth] Could not read the current user", error);
    return null;
  }
});

/** Reads the role from the public users table, defaulting to customer. */
export const getCurrentRole = cache(async (): Promise<UserRole | null> => {
  const user = await getCurrentUser();
  if (!user) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return "customer";
  }

  const { data, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .maybeSingle<{ role: UserRole }>();

  if (error) {
    console.error("[auth] Could not read user role", error.message);
    return "customer";
  }

  return data?.role ?? "customer";
});

/** Use in pages/components that require a signed-in user. */
export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

/** Use in pages/components that require an administrator. */
export async function requireAdmin(): Promise<AuthUser> {
  const user = await requireUser();
  const role = await getCurrentRole();

  if (role !== "admin") {
    redirect("/dashboard");
  }

  return user;
}
