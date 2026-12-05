import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createRouteSupabaseClient, SupabaseNotConfiguredError } from "@/lib/supabase/route";
import { getSiteOrigin, safeNextPath } from "@/lib/auth/utils";

const OTP_TYPES = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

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
 * OAuth / email-confirmation callback.
 *
 * Handles both the PKCE `code` returned by Google and Supabase email links, and
 * the `token_hash` + `type` variant used by custom email templates.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const next = safeNextPath(searchParams.get("next"));
  const errorParam = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const otpType = searchParams.get("type");

  if (errorParam) {
    console.error("[auth] OAuth callback error", errorParam, errorDescription);

    return loginRedirect(
      request,
      errorParam === "access_denied"
        ? "Google sign-in was cancelled."
        : "We could not complete sign-in. Please try again.",
    );
  }

  const origin = getSiteOrigin(request);
  const destination = new URL(next, origin);

  try {
    const { supabase, redirect } = await createRouteSupabaseClient();

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (!error) {
        return redirect(destination);
      }

      console.error("[auth] Session code exchange failed", error.message);
      return loginRedirect(
        request,
        "That sign-in link is invalid or has expired. Please try again.",
      );
    }

    if (tokenHash && otpType && OTP_TYPES.has(otpType as EmailOtpType)) {
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: otpType as EmailOtpType,
      });

      if (!error) {
        return redirect(destination);
      }

      console.error("[auth] Email OTP verification failed", error.message);
      return loginRedirect(
        request,
        "That confirmation link is invalid or has expired. Please request a new one.",
      );
    }

    return loginRedirect(
      request,
      "That sign-in link is incomplete. Please try again.",
    );
  } catch (error) {
    console.error("[auth] Auth callback failed", error);
    return loginRedirect(
      request,
      error instanceof SupabaseNotConfiguredError
        ? "Authentication is not configured yet. Add your Supabase environment variables."
        : "We could not complete sign-in. Please try again.",
    );
  }
}
