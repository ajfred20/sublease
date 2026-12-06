import "server-only";

import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import {
  AUTH_COOKIE_OPTIONS,
  getSupabaseConfig,
  SUPABASE_NOT_CONFIGURED_MESSAGE,
} from "./config";

let warnedAboutMissingConfig = false;

function isProtectedPath(pathname: string): boolean {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  );
}

function isAuthPath(pathname: string): boolean {
  return pathname === "/login" || pathname === "/sign-up";
}

/**
 * Refreshes the Supabase session and applies route protection in the proxy.
 *
 * - Signed-out users are redirected away from protected routes.
 * - Signed-in users are redirected away from the auth pages.
 * - Refreshed auth cookies are copied onto redirects so the session is kept.
 */
export async function updateSession(
  request: NextRequest,
): Promise<NextResponse> {
  const config = getSupabaseConfig();

  if (!config) {
    if (!warnedAboutMissingConfig) {
      warnedAboutMissingConfig = true;
      console.warn(
        "[auth] Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable authentication.",
      );
    }

    const { pathname, search } = request.nextUrl;

    if (isProtectedPath(pathname)) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = "";
      loginUrl.searchParams.set("error", SUPABASE_NOT_CONFIGURED_MESSAGE);
      loginUrl.searchParams.set("next", `${pathname}${search}`);

      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(config.url, config.anonKey, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }

        response = NextResponse.next({ request });

        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }

        for (const [key, value] of Object.entries(headers)) {
          response.headers.set(key, value);
        }
      },
    },
  });

  // Do not add logic between creating the client and getUser(): a session
  // refresh must be able to write its cookies before the response is built.
  let user: User | null = null;

  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch (error) {
    // An unreachable/unavailable auth server should not crash public pages.
    console.error("[auth] Could not validate the session", error);
  }

  const { pathname, search } = request.nextUrl;

  if (!user && isProtectedPath(pathname)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", `${pathname}${search}`);

    return withAuthCookies(NextResponse.redirect(loginUrl), response);
  }

  if (user && isAuthPath(pathname)) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/dashboard";
    dashboardUrl.search = "";

    return withAuthCookies(NextResponse.redirect(dashboardUrl), response);
  }

  return response;
}

function withAuthCookies(
  target: NextResponse,
  source: NextResponse,
): NextResponse {
  for (const cookie of source.cookies.getAll()) {
    target.cookies.set(cookie);
  }

  for (const [key, value] of source.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") {
      continue;
    }

    if (
      key.toLowerCase() === "cache-control" ||
      key.toLowerCase() === "pragma" ||
      key.toLowerCase() === "expires"
    ) {
      target.headers.set(key, value);
    }
  }

  return target;
}
