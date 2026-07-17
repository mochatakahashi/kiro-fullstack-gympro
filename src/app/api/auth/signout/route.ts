import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();

  const redirectUrl = new URL("/", request.nextUrl.origin);
  return NextResponse.redirect(redirectUrl, { status: 302 });
}
