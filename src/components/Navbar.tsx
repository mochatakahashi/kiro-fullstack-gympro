"use client";

import Link from "next/link";
import { useState } from "react";

interface NavbarProps {
  isLoggedIn?: boolean;
  userEmail?: string;
}

export default function Navbar({ isLoggedIn = false, userEmail }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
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
          <span className="text-xl font-bold text-gray-900">GymPro</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          <Link
            href="/plans"
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            Plans
          </Link>
          {isLoggedIn ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                Dashboard
              </Link>
              <div className="ml-3 flex items-center gap-3">
                <span className="text-sm text-gray-500">{userEmail}</span>
                <form action="/api/auth/signout" method="post">
                  <button type="submit" className="btn-secondary text-xs px-3 py-1.5">
                    Sign Out
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="ml-3 flex items-center gap-2">
              <Link href="/login" className="btn-secondary">
                Log In
              </Link>
              <Link href="/register" className="btn-primary">
                Sign Up Free
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/plans"
              className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Plans & Pricing
            </Link>
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <div className="mt-2 border-t border-gray-100 pt-3">
                  <p className="px-4 text-xs text-gray-500">{userEmail}</p>
                  <form action="/api/auth/signout" method="post" className="mt-2">
                    <button type="submit" className="btn-secondary w-full">
                      Sign Out
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-3">
                <Link href="/login" className="btn-secondary w-full text-center">
                  Log In
                </Link>
                <Link href="/register" className="btn-primary w-full text-center">
                  Sign Up Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
