import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GymPro - Gym Management System",
  description:
    "Manage memberships, access facilities, and book coaches with GymPro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
