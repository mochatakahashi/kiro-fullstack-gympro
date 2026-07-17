import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plans = [
  {
    name: "Basic",
    tier: "basic",
    price: 29,
    description: "For regular gym-goers who want reliable access.",
    features: [
      "Full access to main gym floor",
      "Standard gym equipment",
      "Regular operating hours",
      "QR code check-in",
      "Profile & history dashboard",
    ],
  },
  {
    name: "VIP",
    tier: "vip",
    price: 59,
    popular: true,
    description: "For serious athletes who want the complete experience.",
    features: [
      "Everything in Basic",
      "Exclusive VIP floor access",
      "Boxing facilities",
      "Personal coach booking",
      "Priority equipment access",
      "Extended hours access",
    ],
  },
];

export default function PlansPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-gray-50 py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Pricing
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Choose Your Plan
            </h1>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              Plans are available exclusively at the gym front desk.
              Browse below to see what&apos;s included.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl lg:gap-8">
            {plans.map((plan) => (
              <div
                key={plan.tier}
                className={`card relative flex flex-col ${
                  plan.popular
                    ? "border-primary-200 ring-2 ring-primary-100 shadow-md"
                    : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 right-6">
                    <span className="badge-vip">Most Popular</span>
                  </div>
                )}

                <h2 className="text-xl font-bold text-gray-900">{plan.name}</h2>
                <p className="mt-1 text-sm text-gray-500">{plan.description}</p>

                <p className="mt-6">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-gray-500">/month</span>
                </p>

                <ul className="mt-8 flex-1 space-y-3" role="list">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 w-full rounded-xl bg-gray-100 px-4 py-3 text-center text-sm text-gray-600">
                  Available at the gym front desk
                </div>
              </div>
            ))}
          </div>

          {/* Student Discount Notice */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="rounded-2xl border border-green-100 bg-green-50/50 p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="mt-3 text-base font-semibold text-gray-900">
                Student Discount Available
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                Get 15% off any plan by verifying with a valid school ID or .edu
                email during checkout.
              </p>
            </div>
          </div>

          {/* FAQ Teaser */}
          <div className="mx-auto mt-16 max-w-2xl text-center">
            <h3 className="text-lg font-semibold text-gray-900">
              Have questions?
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              All plans include full access during operating hours, a personal
              dashboard, and QR-based check-in. VIP adds exclusive zones and
              coaching.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
