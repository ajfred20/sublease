import "server-only";

import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_OPTIONS,
  getSupabaseConfig,
  SUPABASE_NOT_CONFIGURED_MESSAGE,
} from "./config";

interface PendingCookie {
  name: string;
  value: string;
  options: CookieOptions;
}

export class SupabaseNotConfiguredError extends Error {
  constructor() {
    super(SUPABASE_NOT_CONFIGURED_MESSAGE);
    this.name = "SupabaseNotConfiguredError";
  }
}

/**
 * Supabase client for Route Handlers.
 *
 * Cookie writes are buffered and applied to the `NextResponse` you return, so
 * `Set-Cookie` and the required `no-store` headers are always forwarded to the
 * browser (including on redirects).
 */
export async function createRouteSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) {
    throw new SupabaseNotConfiguredError();
  }

  const cookieStore = await cookies();
  const pendingCookies: PendingCookie[] = [];
  const pendingHeaders: Record<string, string> = {};

  const supabase = createServerClient(config.url, config.anonKey, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet, headers) {
        Object.assign(pendingHeaders, headers);
        for (const cookie of cookiesToSet) {
          pendingCookies.push(cookie);
        }
      },
    },
  });

  function apply(response: NextResponse): NextResponse {
    for (const { name, value, options } of pendingCookies) {
      response.cookies.set(name, value, options);
    }

    response.headers.set(
      "Cache-Control",
      "private, no-cache, no-store, must-revalidate, max-age=0",
    );
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");

    for (const [key, value] of Object.entries(pendingHeaders)) {
      response.headers.set(key, value);
    }

    return response;
  }

  function json(body: unknown, init?: ResponseInit): NextResponse {
    return apply(NextResponse.json(body, init));
  }

  function redirect(url: string | URL): NextResponse {
    return apply(NextResponse.redirect(url));
  }

  return { supabase, json, redirect };
}
