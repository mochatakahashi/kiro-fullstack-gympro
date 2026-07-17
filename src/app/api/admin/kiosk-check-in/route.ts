import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();

  // Verify the caller is an admin
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const { name, zone } = body;

  if (!name || !zone) {
    return NextResponse.json({ error: "Name and zone are required." }, { status: 400 });
  }

  const validZones = ["main_floor", "vip_floor", "boxing"];
  if (!validZones.includes(zone)) {
    return NextResponse.json({ error: "Invalid zone." }, { status: 400 });
  }

  // Insert check-in with admin's user_id but the client's name
  const { error: insertError } = await supabase.from("check_ins").insert({
    user_id: user.id,
    zone,
    member_name: name,
  });

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, message: `${name} checked in to ${zone}` });
}
