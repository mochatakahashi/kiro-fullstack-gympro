---
inclusion: always
---

# Project Stack & Conventions

## Tech Stack
- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS (mobile-first, responsive design)
- **Backend/Database**: Supabase (PostgreSQL + Auth + Storage)
- **Deployment**: Vercel (auto-deploy from GitHub)
- **Version Control**: GitHub (public repo)

## Architecture Conventions
- Use the Next.js App Router (`src/app/`) with Server Components by default
- Client Components only when needed (interactivity, hooks, browser APIs) — mark with `"use client"`
- Supabase client: use `@/lib/supabase/server` for server components, `@/lib/supabase/client` for client components
- Row Level Security (RLS) is ON by default for all tables — never bypass it from the frontend
- All database queries go through Supabase client (never raw SQL from the app)

## Security
- Environment variables: sensitive keys in `.env.local` (never committed)
- `NEXT_PUBLIC_*` prefix only for values safe to expose to the browser
- Use Supabase Auth for all authentication — no custom auth
- Middleware handles session refresh and route protection

## Design Principles
- Mobile-first responsive design
- Accessible (semantic HTML, ARIA labels, keyboard navigation)
- Clean, modern UI with Tailwind utility classes
- Consistent spacing, typography, and color usage via Tailwind config
- Use the `card`, `btn-primary`, `btn-secondary` component classes defined in globals.css

## Data Model Roles
- `non_member` — browsing only, can view plans
- `basic` — main gym floor access
- `vip` — main floor + VIP floor + boxing + coach booking
- `admin` — full management (verify students, manage users, assign coaches)

## File Organization
- `src/app/` — pages and API routes (App Router)
- `src/components/` — reusable UI components
- `src/lib/` — utilities, Supabase clients, helpers
- `src/types/` — TypeScript type definitions
- `supabase/migrations/` — SQL schema migrations
