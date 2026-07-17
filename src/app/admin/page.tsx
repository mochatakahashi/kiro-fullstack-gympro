import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Verify admin role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect("/dashboard");
  }

  // Fetch all check-ins with member_name and user info
  const { data: allCheckIns } = await supabase
    .from("check_ins")
    .select("*, profile:profiles(full_name, email, role)")
    .order("checked_in_at", { ascending: false })
    .limit(50);

  // Fetch pending student verifications
  const { data: pendingVerifications } = await supabase
    .from("student_verifications")
    .select("*, profile:profiles(full_name, email)")
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  // Fetch member count by role
  const { data: members } = await supabase
    .from("profiles")
    .select("role");

  const stats = {
    total: members?.length || 0,
    basic: members?.filter((m) => m.role === "basic").length || 0,
    vip: members?.filter((m) => m.role === "vip").length || 0,
    non_member: members?.filter((m) => m.role === "non_member").length || 0,
  };

  // Today's check-ins
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayCheckIns = allCheckIns?.filter(
    (ci) => new Date(ci.checked_in_at) >= today
  ) || [];

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="text-xl font-bold text-primary-700">
              GymPro
            </Link>
            <span className="badge bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20 text-xs">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/kiosk" className="btn-primary text-sm">
              Kiosk Check-In
            </Link>
            <Link href="/dashboard" className="btn-secondary text-sm">
              ← Dashboard
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Admin Panel</h1>

        {/* Stats Grid */}
        <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-5">
          <div className="card">
            <p className="text-xs font-medium text-gray-500 uppercase">Total Users</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="card">
            <p className="text-xs font-medium text-gray-500 uppercase">Basic</p>
            <p className="mt-1 text-2xl font-bold text-primary-600">{stats.basic}</p>
          </div>
          <div className="card">
            <p className="text-xs font-medium text-gray-500 uppercase">VIP</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">{stats.vip}</p>
          </div>
          <div className="card">
            <p className="text-xs font-medium text-gray-500 uppercase">Non-Members</p>
            <p className="mt-1 text-2xl font-bold text-gray-400">{stats.non_member}</p>
          </div>
          <div className="card col-span-2 lg:col-span-1">
            <p className="text-xs font-medium text-gray-500 uppercase">Today&apos;s Check-Ins</p>
            <p className="mt-1 text-2xl font-bold text-green-600">{todayCheckIns.length}</p>
          </div>
        </div>

        {/* Check-In Monitor */}
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Check-In Monitor
            </h2>
            <span className="text-sm text-gray-500">
              Last {allCheckIns?.length || 0} entries
            </span>
          </div>

          {allCheckIns && allCheckIns.length > 0 ? (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-100 bg-gray-50/50">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Name</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Zone</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Time</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {allCheckIns.map((ci) => {
                    const checkinDate = new Date(ci.checked_in_at);
                    const displayName = ci.member_name || (ci as any).profile?.full_name || "Unknown";
                    const isKiosk = ci.member_name && (ci as any).profile?.role === "admin";

                    return (
                      <tr key={ci.id} className="hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900">{displayName}</p>
                          {!isKiosk && (ci as any).profile?.email && (
                            <p className="text-xs text-gray-400">{(ci as any).profile.email}</p>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                            ci.zone === "vip_floor"
                              ? "bg-amber-50 text-amber-700"
                              : ci.zone === "boxing"
                              ? "bg-red-50 text-red-700"
                              : "bg-primary-50 text-primary-700"
                          }`}>
                            {ci.zone.replace(/_/g, " ")}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">
                          {checkinDate.toLocaleDateString(undefined, {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600 font-mono">
                          {checkinDate.toLocaleTimeString(undefined, {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                            isKiosk
                              ? "bg-blue-50 text-blue-700"
                              : "bg-gray-50 text-gray-600"
                          }`}>
                            {isKiosk ? "Kiosk" : "Self"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-4 card flex flex-col items-center py-12 text-center">
              <svg className="h-12 w-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="mt-3 text-sm text-gray-400">No check-ins recorded yet.</p>
            </div>
          )}
        </section>

        {/* Pending Student Verifications */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-gray-900">
            Pending Student Verifications
          </h2>
          {pendingVerifications && pendingVerifications.length > 0 ? (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-100 bg-gray-50/50">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Member</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Method</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Details</th>
                    <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {pendingVerifications.map((v) => (
                    <tr key={v.id} className="hover:bg-gray-50/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{(v as any).profile?.full_name}</p>
                        <p className="text-xs text-gray-400">{(v as any).profile?.email}</p>
                      </td>
                      <td className="px-4 py-3 capitalize text-xs">
                        {v.method.replace("_", " ")}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {v.edu_email || (
                          <a
                            href={v.document_url || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:underline"
                          >
                            View Document
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <form action="/api/admin/verify-student" method="post">
                          <input type="hidden" name="id" value={v.id} />
                          <input type="hidden" name="user_id" value={v.user_id} />
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              name="action"
                              value="approve"
                              className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              type="submit"
                              name="action"
                              value="reject"
                              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 text-sm text-gray-500">
              No pending verifications.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
