import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/50 to-white">
          {/* Decorative background */}
          <div className="absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 blur-3xl">
              <div className="aspect-[1155/678] w-[72rem] bg-gradient-to-tr from-primary-200 to-primary-50 opacity-30" />
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pt-32">
            <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
                <span className="text-xs font-medium text-primary-700">
                  Now with VIP Coach Booking
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl text-balance">
                Your Fitness Journey,{" "}
                <span className="gradient-text">Managed</span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg lg:text-xl">
                Access world-class gym facilities, book personal coaches, and
                manage your membership — all from one platform.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <Link href="/register" className="btn-primary px-8 py-3.5 text-base">
                  Get Started Free
                </Link>
                <Link href="/plans" className="btn-secondary px-8 py-3.5 text-base">
                  View Plans
                </Link>
              </div>

              {/* Social Proof */}
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-primary-300 to-primary-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-900">500+</span>{" "}
                  active members and growing
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Features
              </p>
              <h2 className="mt-2 section-heading">
                Everything you need to train smarter
              </h2>
              <p className="mt-4 text-base text-gray-600 sm:text-lg">
                From facility access to personal coaching, GymPro handles the
                logistics so you focus on results.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
              {/* Feature 1 */}
              <div className="group card flex flex-col items-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  Zone Access Control
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Scan your personal QR code at any zone entry. The system
                  validates your membership tier in real-time — main floor,
                  VIP area, or boxing ring.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group card flex flex-col items-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  Personal Coaching
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  VIP members browse coach profiles, view availability, and
                  book dedicated 1-on-1 sessions — all from the dashboard.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group card flex flex-col items-start sm:col-span-2 lg:col-span-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  Student Discounts
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Upload your student ID or connect a .edu email for instant
                  verification and an automatic 15% discount on any plan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Plans Preview */}
        <section className="bg-gray-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Pricing
              </p>
              <h2 className="mt-2 section-heading">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-base text-gray-600 sm:text-lg">
                Two plans, no hidden fees. Upgrade or downgrade anytime.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl lg:gap-8">
              {/* Basic Plan */}
              <div className="card flex flex-col">
                <h3 className="text-lg font-semibold text-gray-900">Basic</h3>
                <p className="mt-1 text-sm text-gray-500">For regular gym-goers</p>
                <p className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">$29</span>
                  <span className="text-sm text-gray-500">/month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3" role="list">
                  {[
                    "Full main floor access",
                    "Standard gym equipment",
                    "Regular operating hours",
                    "QR code check-in",
                    "Profile & history dashboard",
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/register?plan=basic" className="btn-secondary mt-8 w-full justify-center">
                  Start with Basic
                </Link>
              </div>

              {/* VIP Plan */}
              <div className="card relative flex flex-col border-primary-200 ring-2 ring-primary-100">
                <div className="absolute -top-3 right-6">
                  <span className="badge-vip text-xs">Most Popular</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">VIP</h3>
                <p className="mt-1 text-sm text-gray-500">For serious athletes</p>
                <p className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">$59</span>
                  <span className="text-sm text-gray-500">/month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3" role="list">
                  {[
                    "Everything in Basic",
                    "Exclusive VIP floor",
                    "Boxing facilities",
                    "Personal coach booking",
                    "Priority equipment",
                    "Extended hours",
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="/register?plan=vip" className="btn-primary mt-8 w-full justify-center">
                  Go VIP
                </Link>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-gray-500">
              Students get 15% off any plan.{" "}
              <Link href="/register" className="text-primary-600 hover:underline">
                Verify during checkout →
              </Link>
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative isolate overflow-hidden rounded-3xl bg-primary-600 px-6 py-16 text-center shadow-2xl sm:px-16 lg:px-24">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                Ready to start your fitness journey?
              </h2>
              <p className="mt-4 text-base text-primary-100 sm:text-lg">
                Join hundreds of members who train smarter with GymPro.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-primary-700 shadow-sm hover:bg-primary-50 transition-colors"
                >
                  Create Free Account
                </Link>
              </div>
              {/* Decorative gradient */}
              <div className="absolute -top-24 right-0 -z-10 transform-gpu blur-3xl" aria-hidden="true">
                <div className="aspect-[1404/767] w-[87.75rem] bg-gradient-to-r from-primary-400 to-primary-800 opacity-25" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
