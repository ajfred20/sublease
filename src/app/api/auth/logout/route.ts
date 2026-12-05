import { createRouteSupabaseClient } from "@/lib/supabase/route";
import {
  authRouteErrorResponse,
  errorResponse,
  isSameOriginRequest,
} from "@/lib/auth/route-helpers";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return errorResponse("This request is not allowed.", 403);
  }

  try {
    const { supabase, json } = await createRouteSupabaseClient();

    // Clears the Supabase session cookies even if the auth server call fails.
    await supabase.auth.signOut();

    return json({ success: true });
  } catch (error) {
    return authRouteErrorResponse(error);
  }
}
