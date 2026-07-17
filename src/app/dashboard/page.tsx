import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const role = profile?.role || "non_member";
  const isVip = role === "vip";
  const isBasicOrVip = role === "basic" || role === "vip";
  const isAdmin = role === "admin";

  // Fetch recent check-ins
  const { data: checkIns } = await supabase
    .from("check_ins")
    .select("*")
    .eq("user_id", user.id)
    .order("checked_in_at", { ascending: false })
    .limit(10);

  // Zones the user can access
  const accessibleZones: { value: string; label: string }[] = [];
  if (isBasicOrVip || isAdmin) {
    accessibleZones.push({ value: "main_floor", label: "Main Floor" });
  }
  if (isVip || isAdmin) {
    accessibleZones.push({ value: "vip_floor", label: "VIP Floor" });
    accessibleZones.push({ value: "boxing", label: "Boxing Area" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar isLoggedIn userEmail={user.email} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Welcome back, {profile?.full_name || "Member"} 👋
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={
                  role === "vip"
                    ? "badge-vip"
                    : role === "basic"
                    ? "badge-primary"
                    : role === "admin"
                    ? "badge bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20"
                    : "badge bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-200"
                }
              >
                {role === "non_member" ? "No Active Plan" : role.toUpperCase()}
              </span>
              {profile?.is_student_verified && (
                <span className="badge-success">Student Verified ✓</span>
              )}
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {/* Left Column - Main Content */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-2">
              {/* Non-Member Notice */}
              {role === "non_member" && (
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-white shadow-lg sm:p-8">
                  <div className="relative z-10">
                    <h2 className="text-xl font-bold sm:text-2xl">
                      Visit the Gym to Activate Your Plan
                    </h2>
                    <p className="mt-2 text-sm text-primary-100 sm:text-base">
                      Membership plans can only be availed at the gym front desk.
                      Visit us to choose Basic or VIP and start checking in.
                    </p>
                    <Link
                      href="/plans"
                      className="mt-4 inline-flex items-center justify-center rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-primary-700 shadow-sm hover:bg-primary-50 transition-colors"
                    >
                      Preview Plans →
                    </Link>
                  </div>
                  <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-primary-500/30 blur-2xl" aria-hidden="true" />
                </div>
              )}

              {/* CHECK-IN Section */}
              {(isBasicOrVip || isAdmin) && (
                <div className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">
                        Check In Now
                      </h2>
                      <p className="mt-0.5 text-sm text-gray-500">
                        Select your zone and check in to the gym
                      </p>
                    </div>
                    <div className="hidden sm:block">
                      <span className={isVip ? "badge-vip" : isAdmin ? "badge bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20" : "badge-primary"}>
                        {isVip ? "VIP" : isAdmin ? "ADMIN" : "Basic"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {accessibleZones.map((zone) => (
                      <form key={zone.value} action="/api/check-in" method="post">
                        <input type="hidden" name="zone" value={zone.value} />
                        <button
                          type="submit"
                          className="w-full rounded-xl border-2 border-gray-200 bg-white p-4 text-center hover:border-primary-300 hover:bg-primary-50 transition-all active:scale-[0.98]"
                        >
                          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                            <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-gray-900">{zone.label}</p>
                          <p className="text-xs text-gray-500">Tap to check in</p>
                        </button>
                      </form>
                    ))}
                  </div>
                </div>
              )}

              {/* Check-In History */}
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900">
                  Recent Check-Ins
                </h2>
                {checkIns && checkIns.length > 0 ? (
                  <ul className="mt-4 divide-y divide-gray-100" role="list">
                    {checkIns.map((ci) => (
                      <li
                        key={ci.id}
                        className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50">
                            <svg
                              className="h-4 w-4 text-primary-600"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              aria-hidden="true"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-sm font-medium text-gray-700 capitalize">
                            {ci.zone.replace(/_/g, " ")}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(ci.checked_in_at).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 flex flex-col items-center py-8 text-center">
                    <svg
                      className="h-10 w-10 text-gray-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="mt-2 text-sm text-gray-400">
                      No check-ins yet. Use the buttons above to check in.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-4 sm:space-y-6">
              {/* Coach Booking (VIP Only) */}
              {isVip && (
                <div className="card">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
                      <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Personal Coaching</h3>
                      <p className="text-xs text-gray-500">VIP exclusive</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-600">
                    Book a 1-on-1 session with your dedicated coach.
                  </p>
                  <Link href="/coaches" className="btn-primary mt-4 w-full justify-center text-xs">
                    Browse Coaches
                  </Link>
                </div>
              )}

              {/* Student Discount */}
              {isBasicOrVip && !profile?.is_student_verified && (
                <div className="card border-green-100 bg-green-50/50">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100">
                      <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">Student Discount</h3>
                      <p className="text-xs text-gray-500">Save 15% on your plan</p>
                    </div>
                  </div>
                  <Link href="/dashboard/student-verify" className="btn-secondary mt-4 w-full justify-center text-xs">
                    Verify Student Status
                  </Link>
                </div>
              )}

              {/* Quick Stats */}
              <div className="card">
                <h3 className="text-sm font-semibold text-gray-900">Quick Stats</h3>
                <dl className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-500">Member since</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {profile?.created_at
                        ? new Date(profile.created_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })
                        : "—"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-500">Total check-ins</dt>
                    <dd className="text-sm font-medium text-gray-900">{checkIns?.length || 0}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-sm text-gray-500">Plan</dt>
                    <dd className="text-sm font-medium text-gray-900 capitalize">
                      {role === "non_member" ? "None" : role}
                    </dd>
                  </div>
                  {profile?.is_student_verified && (
                    <div className="flex items-center justify-between">
                      <dt className="text-sm text-gray-500">Discount</dt>
                      <dd className="text-sm font-medium text-green-600">
                        {profile.student_discount_percent}% student
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Admin Link */}
              {isAdmin && (
                <Link
                  href="/admin"
                  className="card flex items-center gap-3 border-red-100 bg-red-50/50 hover:bg-red-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100">
                    <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Admin Panel</h3>
                    <p className="text-xs text-gray-500">Manage users & monitor check-ins</p>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
