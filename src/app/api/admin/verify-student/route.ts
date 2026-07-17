import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();

  // Verify caller is admin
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

  const formData = await request.formData();
  const verificationId = formData.get("id") as string;
  const userId = formData.get("user_id") as string;
  const action = formData.get("action") as string;

  if (!verificationId || !userId || !action) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const status = action === "approve" ? "approved" : "rejected";

  // Update verification status
  await supabase
    .from("student_verifications")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", verificationId);

  // If approved, apply student discount to user profile
  if (status === "approved") {
    await supabase
      .from("profiles")
      .update({
        is_student_verified: true,
        student_discount_percent: 15, // 15% student discount
      })
      .eq("id", userId);
  }

  return NextResponse.redirect(new URL("/admin", request.url), {
    status: 302,
  });
}
