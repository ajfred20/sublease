import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { AUTH_COOKIE_OPTIONS, getSupabaseConfig } from "./config";

/**
 * Supabase client for Server Components, Server Actions, and other server
 * contexts that can read (but not always write) Next.js cookies.
 *
 * Returns `null` when Supabase is not configured so callers can render a
 * helpful "auth not configured" state instead of crashing.
 */
export async function createServerSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(config.url, config.anonKey, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components cannot write cookies. The proxy refreshes the
          // session before rendering, so this is safe to ignore here.
        }
      },
    },
  });
}
