import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function CoachesPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Verify VIP access
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "vip") {
    redirect("/dashboard");
  }

  // Fetch available coaches
  const { data: coaches } = await supabase
    .from("coaches")
    .select("*")
    .eq("available", true)
    .order("full_name");

  // Fetch user's upcoming bookings
  const { data: bookings } = await supabase
    .from("coach_bookings")
    .select("*, coach:coaches(*)")
    .eq("user_id", user.id)
    .in("status", ["pending", "confirmed"])
    .order("scheduled_at", { ascending: true });

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="text-2xl font-bold text-primary-700">
            GymPro
          </Link>
          <Link href="/dashboard" className="btn-secondary text-sm">
            Back to Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-900">Personal Coaches</h1>
        <p className="mt-1 text-gray-600">
          Browse available coaches and book your 1-on-1 sessions.
        </p>

        {/* Upcoming Bookings */}
        {bookings && bookings.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Your Upcoming Sessions
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {bookings.map((booking) => (
                <div key={booking.id} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {booking.coach?.full_name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {booking.coach?.specialty}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    {new Date(booking.scheduled_at).toLocaleString()} •{" "}
                    {booking.duration_minutes} min
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Available Coaches */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900">
            Available Coaches
          </h2>
          {coaches && coaches.length > 0 ? (
            <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {coaches.map((coach) => (
                <div key={coach.id} className="card flex flex-col">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-xl font-bold text-primary-700">
                    {coach.full_name
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-gray-900">
                    {coach.full_name}
                  </h3>
                  <p className="text-sm font-medium text-primary-600">
                    {coach.specialty}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-gray-600">
                    {coach.bio}
                  </p>
                  <Link
                    href={`/coaches/${coach.id}/book`}
                    className="btn-primary mt-4"
                  >
                    Book Session
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-gray-500">
              No coaches available at the moment. Check back soon.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
