import type { NextRequest } from "next/server";
import { createRouteSupabaseClient } from "@/lib/supabase/route";
import { signInSchema, firstValidationMessage } from "@/lib/auth/schemas";
import { friendlyAuthError, toAuthUser } from "@/lib/auth/utils";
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

  const parsed = signInSchema.safeParse(body.value);

  if (!parsed.success) {
    return errorResponse(firstValidationMessage(parsed.error), 422);
  }

  try {
    const { supabase, json } = await createRouteSupabaseClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      return json(
        { error: friendlyAuthError(error) },
        { status: error.status === 429 ? 429 : 401 },
      );
    }

    if (!data.user) {
      return json(
        { error: "We could not sign you in. Please try again." },
        { status: 401 },
      );
    }

    return json({ user: toAuthUser(data.user) });
  } catch (error) {
    return authRouteErrorResponse(error);
  }
}
