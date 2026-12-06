import "server-only";

import { NextResponse } from "next/server";
import { SupabaseNotConfiguredError } from "@/lib/supabase/route";

const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
} as const;

export function errorResponse(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status, headers: NO_STORE_HEADERS });
}

/**
 * Blocks cross-site browser requests to state-changing auth endpoints while
 * still allowing non-browser clients (which send no Origin header).
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  const allowed = new Set<string>([new URL(request.url).origin]);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  if (forwardedHost) {
    allowed.add(`${forwardedProto || "https"}://${forwardedHost}`);
  }

  return allowed.has(origin);
}

/**
 * Converts an unexpected route error into a safe JSON response. Supabase being
 * unconfigured returns a 503 with actionable setup copy.
 */
export function authRouteErrorResponse(error: unknown): NextResponse {
  if (error instanceof SupabaseNotConfiguredError) {
    return errorResponse(error.message, 503);
  }

  console.error("[auth] Unhandled route error", error);
  return errorResponse("Something went wrong. Please try again.", 500);
}

export async function parseJsonRequest(
  request: Request,
): Promise<
  | { ok: true; value: unknown }
  | { ok: false; response: NextResponse }
> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";

  if (!isSameOriginRequest(request)) {
    return {
      ok: false,
      response: errorResponse("This request is not allowed.", 403),
    };
  }

  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      response: errorResponse("Send the request body as JSON.", 415),
    };
  }

  try {
    return { ok: true, value: await request.json() };
  } catch {
    return {
      ok: false,
      response: errorResponse("The request body is not valid JSON.", 400),
    };
  }
}
