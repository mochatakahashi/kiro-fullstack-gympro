import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get user profile to check role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role === "non_member") {
    return NextResponse.json(
      { error: "You need an active membership to check in." },
      { status: 403 }
    );
  }

  const formData = await request.formData();
  const zone = formData.get("zone") as string;

  // Validate zone access based on role
  const allowedZones: Record<string, string[]> = {
    basic: ["main_floor"],
    vip: ["main_floor", "vip_floor", "boxing"],
    admin: ["main_floor", "vip_floor", "boxing"],
  };

  const userZones = allowedZones[profile.role] || [];
  if (!userZones.includes(zone)) {
    return NextResponse.json(
      { error: "You do not have access to this zone." },
      { status: 403 }
    );
  }

  // Insert check-in record with member name
  const { error: insertError } = await supabase.from("check_ins").insert({
    user_id: user.id,
    zone,
    member_name: profile.full_name || user.email || "Unknown",
  });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.redirect(new URL("/dashboard", request.url), {
    status: 302,
  });
}
