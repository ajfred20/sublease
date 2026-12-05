import { NextResponse, type NextRequest } from "next/server";
import { createRouteSupabaseClient, SupabaseNotConfiguredError } from "@/lib/supabase/route";
import { getSiteOrigin, safeNextPath } from "@/lib/auth/utils";

function loginRedirect(request: NextRequest, message: string): NextResponse {
  const url = new URL("/login", getSiteOrigin(request));
  url.searchParams.set("error", message);

  const response = NextResponse.redirect(url);
  response.headers.set(
    "Cache-Control",
    "private, no-cache, no-store, must-revalidate, max-age=0",
  );
  return response;
}

/**
 * Starts the Google OAuth (PKCE) flow through Supabase.
 *
 * Supabase stores the PKCE verifier in a cookie, then redirects the browser to
 * Google. Google returns to /api/auth/callback, which exchanges the code for a
 * session and sets the auth cookies.
 */
export async function GET(request: NextRequest) {
  const next = safeNextPath(request.nextUrl.searchParams.get("next"));
  const origin = getSiteOrigin(request);

  try {
    const { supabase, redirect } = await createRouteSupabaseClient();

    const callbackUrl = new URL(`${origin}/api/auth/callback`);
    callbackUrl.searchParams.set("next", next);

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callbackUrl.toString(),
        skipBrowserRedirect: true,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (error || !data.url) {
      console.error("[auth] Could not start Google OAuth", error?.message);
      return loginRedirect(
        request,
        "Could not start Google sign-in. Please try again.",
      );
    }

    return redirect(data.url);
  } catch (error) {
    console.error("[auth] Google OAuth route failed", error);
    return loginRedirect(
      request,
      error instanceof SupabaseNotConfiguredError
        ? "Authentication is not configured yet. Add your Supabase environment variables."
        : "Could not start Google sign-in. Please try again.",
    );
  }
}
