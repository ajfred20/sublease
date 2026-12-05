/**
 * Supabase configuration.
 *
 * Environment variables are read lazily (at call time) so that a missing
 * configuration produces a clear runtime error instead of breaking the build.
 */

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return { url: normalizeUrl(url), anonKey };
}

export const SUPABASE_NOT_CONFIGURED_MESSAGE =
  "Authentication is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment.";

/**
 * Auth cookies are only ever read/written by our server code, so they can be
 * HttpOnly. Secure is enabled in production (HTTPS).
 */
export const AUTH_COOKIE_OPTIONS = {
  path: "/",
  sameSite: "lax",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
} as const;
