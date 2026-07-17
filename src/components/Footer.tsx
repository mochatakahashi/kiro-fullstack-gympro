import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6.5 6.5h11M6.5 17.5h11M3 12h18M4.5 6.5v11M19.5 6.5v11" />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900">GymPro</span>
            </div>
            <p className="mt-3 text-sm text-gray-500 max-w-xs">
              Your all-in-one platform for gym membership, facility access, and personal coaching.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Product</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/plans" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  Plans & Pricing
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Features</h3>
            <ul className="mt-3 space-y-2">
              <li className="text-sm text-gray-500">Zone Access Control</li>
              <li className="text-sm text-gray-500">Coach Booking</li>
              <li className="text-sm text-gray-500">Student Discounts</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Support</h3>
            <ul className="mt-3 space-y-2">
              <li className="text-sm text-gray-500">Help Center</li>
              <li className="text-sm text-gray-500">Contact Us</li>
              <li className="text-sm text-gray-500">Privacy Policy</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6">
          <p className="text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} GymPro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
