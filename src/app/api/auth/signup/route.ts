import type { NextRequest } from "next/server";
import { createRouteSupabaseClient } from "@/lib/supabase/route";
import { signUpSchema, firstValidationMessage } from "@/lib/auth/schemas";
import {
  friendlyAuthError,
  getSiteOrigin,
  safeNextPath,
  toAuthUser,
} from "@/lib/auth/utils";
import {
  authRouteErrorResponse,
  errorResponse,
  parseJsonRequest,
} from "@/lib/auth/route-helpers";

export async function POST(request: NextRequest) {
  const body = await parseJsonRequest(request);

  if (!body.ok) {
    return body.response;
  }

  const parsed = signUpSchema.safeParse(body.value);

  if (!parsed.success) {
    return errorResponse(firstValidationMessage(parsed.error), 422);
  }

  try {
    const { supabase, json } = await createRouteSupabaseClient();
    const { email, password, fullName } = parsed.data;
    const origin = getSiteOrigin(request);
    const nextPath = safeNextPath(parsed.data.next);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${origin}/api/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      const status =
        error.code === "user_already_exists" || error.code === "email_exists"
          ? 409
          : error.status === 429
            ? 429
            : 422;

      return json({ error: friendlyAuthError(error) }, { status });
    }

    if (!data.user) {
      return json(
        { error: "We could not create your account. Please try again." },
        { status: 500 },
      );
    }

    return json(
      {
        user: toAuthUser(data.user),
        requiresEmailConfirmation: !data.session,
      },
      { status: data.session ? 201 : 200 },
    );
  } catch (error) {
    return authRouteErrorResponse(error);
  }
}
