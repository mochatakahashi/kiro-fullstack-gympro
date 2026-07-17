"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function StudentVerifyPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"id_upload" | "edu_email">("edu_email");
  const [eduEmail, setEduEmail] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in.");
      setLoading(false);
      return;
    }

    if (method === "edu_email") {
      if (!eduEmail.endsWith(".edu")) {
        setError("Please provide a valid .edu email address.");
        setLoading(false);
        return;
      }

      const { error: insertError } = await supabase
        .from("student_verifications")
        .insert({
          user_id: user.id,
          method: "edu_email",
          edu_email: eduEmail,
          status: "pending",
        });

      if (insertError) {
        setError(insertError.message);
        setLoading(false);
        return;
      }
    } else {
      if (!file) {
        setError("Please upload your student ID.");
        setLoading(false);
        return;
      }

      // Upload file to Supabase Storage
      const filePath = `student-ids/${user.id}/${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("documents")
        .upload(filePath, file);

      if (uploadError) {
        setError(uploadError.message);
        setLoading(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("documents")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("student_verifications")
        .insert({
          user_id: user.id,
          method: "id_upload",
          document_url: urlData.publicUrl,
          status: "pending",
        });

      if (insertError) {
        setError(insertError.message);
        setLoading(false);
        return;
      }
    }

    setSuccess(true);
    setLoading(false);
    setTimeout(() => router.push("/dashboard"), 2000);
  }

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

      <div className="mx-auto max-w-lg px-6 py-12">
        <div className="card">
          <h1 className="text-2xl font-bold text-gray-900">
            Verify Student Status
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Verify your student status to receive a discount on your membership.
          </p>

          {success ? (
            <div className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700" role="status">
              Verification submitted! You&apos;ll be redirected shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
                  {error}
                </div>
              )}

              {/* Method Selection */}
              <fieldset>
                <legend className="block text-sm font-medium text-gray-700">
                  Verification Method
                </legend>
                <div className="mt-2 flex gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="method"
                      value="edu_email"
                      checked={method === "edu_email"}
                      onChange={() => setMethod("edu_email")}
                      className="text-primary-600"
                    />
                    .edu Email
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="method"
                      value="id_upload"
                      checked={method === "id_upload"}
                      onChange={() => setMethod("id_upload")}
                      className="text-primary-600"
                    />
                    Upload Student ID
                  </label>
                </div>
              </fieldset>

              {method === "edu_email" ? (
                <div>
                  <label htmlFor="eduEmail" className="block text-sm font-medium text-gray-700">
                    .edu Email Address
                  </label>
                  <input
                    id="eduEmail"
                    type="email"
                    required
                    value={eduEmail}
                    onChange={(e) => setEduEmail(e.target.value)}
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    placeholder="you@university.edu"
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="studentId" className="block text-sm font-medium text-gray-700">
                    Student ID Image
                  </label>
                  <input
                    id="studentId"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:rounded-lg file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary-700 hover:file:bg-primary-100"
                  />
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? "Submitting..." : "Submit Verification"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
