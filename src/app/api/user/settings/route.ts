import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server"; // adjust import if your server Supabase client lives at a different path

export async function PATCH(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json().catch(() => null);

    const rawName = typeof body?.displayName === "string" ? body.displayName.trim() : "";
    const renewalReminders =
      typeof body?.renewalReminders === "boolean" ? body.renewalReminders : true;

    if (!rawName) {
      return NextResponse.json(
        { error: "Display name is required." },
        { status: 400 },
      );
    }

    if (rawName.length > 80) {
      return NextResponse.json(
        { error: "Display name must be 80 characters or fewer." },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Update only safe profile columns on public.users (never mutate `role`)
    const { data, error } = await supabase
      .from("users")
      .update({
        full_name: rawName,
      })
      .eq("id", user.id)
      .select("id, email, full_name")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to update user settings." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      user: {
        id: data.id,
        email: data.email,
        displayName: data.full_name ?? rawName,
        renewalReminders,
      },
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}