# GymPro - Gym Management System

A centralized portal for user authentication, membership tiers, facility access, coach booking, and student discounts. Built with Next.js, Supabase, and deployed on Vercel.

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + Tailwind CSS
- **Backend & Database**: Supabase (PostgreSQL + Auth + Row Level Security)
- **Deployment**: Vercel
- **Version Control**: GitHub

## Features

- **Authentication**: Secure sign-up/login via Supabase Auth
- **Membership Tiers**: Basic ($29/mo) and VIP ($59/mo) plans
- **Zone Access Control**: QR-code-based facility access (Main Floor, VIP Floor, Boxing)
- **Coach Booking**: VIP members can browse and book 1-on-1 sessions
- **Student Discounts**: Verify via .edu email or student ID upload for 15% off
- **Admin Panel**: Manage users, verify students, monitor check-ins

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase project (free tier works)

### Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd gym-management-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file and fill in your Supabase credentials:
   ```bash
   cp .env.local.example .env.local
   ```

4. Run the database migration in your Supabase SQL Editor:
   - Open `supabase/migrations/001_initial_schema.sql`
   - Paste and run in your Supabase project's SQL Editor

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Push to GitHub and connect the repository to Vercel. Set the environment variables in the Vercel dashboard:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & Register pages
│   ├── admin/           # Admin panel (user mgmt, student verification)
│   ├── api/             # API routes (auth, admin actions)
│   ├── coaches/         # Coach listing & booking (VIP only)
│   ├── dashboard/       # Member dashboard + student verification
│   ├── plans/           # Membership plan selection
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Landing page
├── components/          # Reusable UI components
├── lib/supabase/        # Supabase client (browser, server, middleware)
└── types/               # TypeScript type definitions
supabase/
└── migrations/          # SQL schema & RLS policies
```

## User Roles

| Role | Access |
|------|--------|
| Non-Member | Browse plans, purchase day passes |
| Basic | Main gym floor, standard equipment |
| VIP | Main floor + VIP floor + Boxing + Coach booking |
| Admin | Full management capabilities |
