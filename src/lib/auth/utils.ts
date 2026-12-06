import type { AuthError, User } from "@supabase/supabase-js";

export interface AuthUser {
  id: string;
  email: string | null;
  fullName: string | null;
}

/**
 * Turns a Supabase auth user into the small, safe shape the client needs.
 * Never send the raw auth user object to the browser.
 */
export function toAuthUser(user: User): AuthUser {
  const metadata = user.user_metadata ?? {};
  const fullName =
    typeof metadata.full_name === "string"
      ? metadata.full_name
      : typeof metadata.name === "string"
        ? metadata.name
        : null;

  return {
    id: user.id,
    email: user.email ?? null,
    fullName: fullName?.trim() || null,
  };
}

/**
 * Prevents open redirects by only allowing same-site, absolute paths.
 */
export function safeNextPath(value: unknown, fallback = "/dashboard"): string {
  if (typeof value !== "string") {
    return fallback;
  }

  const path = value.trim();

  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.startsWith("/api") ||
    path.startsWith("/_next") ||
    path.includes("\\") ||
    /[\u0000-\u001f]/.test(path)
  ) {
    return fallback;
  }

  return path;
}

/**
 * Resolves the public origin for OAuth redirects. In production set
 * NEXT_PUBLIC_SITE_URL so the callback always matches the URL allow-listed in
 * Supabase.
 */
export function getSiteOrigin(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const requestUrl = new URL(request.url);
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const forwardedHost = request.headers.get("x-forwarded-host");
  const protocol = forwardedProto || requestUrl.protocol.replace(":", "");
  const host = forwardedHost || request.headers.get("host") || requestUrl.host;

  return `${protocol}://${host}`;
}

/**
 * Maps Supabase auth errors to copy that is safe and useful for customers.
 */
export function friendlyAuthError(error: AuthError): string {
  switch (error.code) {
    case "invalid_credentials":
      return "Incorrect email or password.";
    case "email_not_confirmed":
      return "Please confirm your email address before signing in. Check your inbox for the confirmation link.";
    case "user_already_exists":
    case "email_exists":
      return "An account with this email already exists. Try signing in instead.";
    case "weak_password":
      return "Choose a stronger password with at least 8 characters.";
    case "same_password":
      return "Choose a password you have not used before.";
    case "signup_disabled":
      return "New sign-ups are currently disabled. Please contact support.";
    case "over_email_send_rate_limit":
      return "Too many confirmation emails have been requested. Please wait a few minutes and try again.";
    case "over_request_rate_limit":
      return "Too many attempts. Please wait a moment and try again.";
    default:
      console.error("[auth] Unmapped auth error", error.code, error.message);
      return "We could not complete that request. Please try again.";
  }
}
