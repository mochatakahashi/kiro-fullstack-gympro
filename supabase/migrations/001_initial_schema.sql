-- ============================================
-- GymPro Database Schema
-- ============================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text not null default '',
  role text not null default 'non_member' check (role in ('non_member', 'basic', 'vip', 'admin')),
  is_student_verified boolean not null default false,
  student_discount_percent integer not null default 0,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Auto-create profile on sign-up (secure: search_path set, not callable via API)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$ language plpgsql security definer set search_path = '';

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Revoke direct execution of the trigger function
revoke all on function public.handle_new_user() from anon;
revoke all on function public.handle_new_user() from authenticated;
revoke all on function public.handle_new_user() from public;

-- ============================================
-- COACHES TABLE
-- ============================================
create table public.coaches (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  specialty text not null,
  bio text not null default '',
  avatar_url text,
  available boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================
-- COACH BOOKINGS TABLE
-- ============================================
create table public.coach_bookings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  coach_id uuid references public.coaches(id) on delete cascade not null,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 60,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- ============================================
-- CHECK-INS TABLE
-- ============================================
create table public.check_ins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  zone text not null check (zone in ('main_floor', 'vip_floor', 'boxing')),
  checked_in_at timestamptz not null default now()
);

-- ============================================
-- STUDENT VERIFICATIONS TABLE
-- ============================================
create table public.student_verifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  method text not null check (method in ('id_upload', 'edu_email')),
  document_url text,
  edu_email text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================
-- INDEXES (foreign keys)
-- ============================================
create index idx_check_ins_user_id on public.check_ins(user_id);
create index idx_coach_bookings_user_id on public.coach_bookings(user_id);
create index idx_coach_bookings_coach_id on public.coach_bookings(coach_id);
create index idx_student_verifications_user_id on public.student_verifications(user_id);

-- ============================================
-- ROW LEVEL SECURITY
-- Using (select auth.uid()) for init-plan optimization
-- Consolidated policies: owner OR admin in one policy
-- ============================================

-- PROFILES
alter table public.profiles enable row level security;

create policy "profiles_select" on public.profiles for select
  using (
    (select auth.uid()) = id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "profiles_update" on public.profiles for update
  using ((select auth.uid()) = id);

-- COACHES
alter table public.coaches enable row level security;

create policy "coaches_select" on public.coaches for select
  using ((select auth.uid()) is not null);

create policy "coaches_admin_insert" on public.coaches for insert
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "coaches_admin_update" on public.coaches for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "coaches_admin_delete" on public.coaches for delete
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

-- COACH BOOKINGS
alter table public.coach_bookings enable row level security;

create policy "bookings_select" on public.coach_bookings for select
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "bookings_insert" on public.coach_bookings for insert
  with check ((select auth.uid()) = user_id);

create policy "bookings_update" on public.coach_bookings for update
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

-- CHECK-INS
alter table public.check_ins enable row level security;

create policy "checkins_select" on public.check_ins for select
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "checkins_insert" on public.check_ins for insert
  with check ((select auth.uid()) = user_id);

-- STUDENT VERIFICATIONS
alter table public.student_verifications enable row level security;

create policy "verifications_select" on public.student_verifications for select
  using (
    (select auth.uid()) = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );

create policy "verifications_insert" on public.student_verifications for insert
  with check ((select auth.uid()) = user_id);

create policy "verifications_update" on public.student_verifications for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  );
