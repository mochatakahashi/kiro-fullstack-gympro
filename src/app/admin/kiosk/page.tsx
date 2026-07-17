"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function KioskPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [zone, setZone] = useState("main_floor");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckIn(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter the client's name.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    const res = await fetch("/api/admin/kiosk-check-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), zone }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Check-in failed.");
      setLoading(false);
      return;
    }

    setSuccess(`${name.trim()} checked in to ${zone.replace(/_/g, " ")}!`);
    setName("");
    setLoading(false);

    // Clear success message after 3 seconds
    setTimeout(() => setSuccess(null), 3000);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/admin" className="text-xl font-bold text-primary-700">
              GymPro
            </Link>
            <span className="badge bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20 text-xs">
              Kiosk Mode
            </span>
          </div>
          <Link href="/admin" className="btn-secondary text-sm">
            ← Admin Panel
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="text-center mb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100">
            <svg className="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Client Check-In</h1>
          <p className="mt-1 text-sm text-gray-500">
            Enter the client&apos;s name to check them in
          </p>
        </div>

        <div className="card p-8">
          {success && (
            <div className="mb-6 rounded-xl bg-green-50 p-4 text-center text-sm font-medium text-green-700 ring-1 ring-inset ring-green-200" role="status">
              ✓ {success}
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-inset ring-red-200" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleCheckIn} className="space-y-5">
            <div>
              <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">
                Client Name <span className="text-red-500">*</span>
              </label>
              <input
                id="clientName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field mt-1.5"
                placeholder="Enter client's full name"
                autoFocus
                autoComplete="off"
              />
            </div>

            <div>
              <label htmlFor="zone" className="block text-sm font-medium text-gray-700">
                Zone
              </label>
              <select
                id="zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="input-field mt-1.5"
              >
                <option value="main_floor">Main Floor</option>
                <option value="vip_floor">VIP Floor</option>
                <option value="boxing">Boxing Area</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Checking in...
                </span>
              ) : (
                "Check In Client"
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
