-- ============================================================
-- Gym Tracker — Supabase Schema v3
-- Run this ENTIRE script in: Supabase Dashboard → SQL Editor
-- ============================================================

-- ── User profiles ────────────────────────────────────────────
create table if not exists public.user_profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text not null unique,
  created_at   timestamptz not null default now()
);

-- ── Workout sessions ─────────────────────────────────────────
create table if not exists public.workout_sessions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users(id) on delete cascade,
  routine_id       text not null,
  routine_title    text not null,
  started_at       timestamptz not null,
  completed_at     timestamptz,
  total_weight_kg  numeric,
  duration_minutes integer,
  created_at       timestamptz not null default now()
);

-- ── Workout sets ─────────────────────────────────────────────
create table if not exists public.workout_sets (
  id             uuid primary key default gen_random_uuid(),
  session_id     uuid not null references public.workout_sessions(id) on delete cascade,
  exercise_id    text not null,
  exercise_name  text not null,
  weight_kg      numeric not null,
  reps           integer not null,
  completed_at   timestamptz not null,
  created_at     timestamptz not null default now()
);

-- ── Indexes ──────────────────────────────────────────────────
create index if not exists idx_workout_sessions_user_id
  on public.workout_sessions(user_id);
create index if not exists idx_workout_sessions_started_at
  on public.workout_sessions(started_at desc);
create index if not exists idx_workout_sets_session_id
  on public.workout_sets(session_id);

-- ── Row Level Security ────────────────────────────────────────
alter table public.user_profiles    enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.workout_sets     enable row level security;

-- Drop existing policies before recreating (safe to re-run)
drop policy if exists "Users manage own profile"    on public.user_profiles;
drop policy if exists "Users insert own profile"    on public.user_profiles;
drop policy if exists "Users read own profile"      on public.user_profiles;
drop policy if exists "Users manage own sessions"   on public.workout_sessions;
drop policy if exists "Users manage own sets"       on public.workout_sets;

-- user_profiles: split insert and select/update/delete
-- Insert: authenticated user can only insert their own row
create policy "Users insert own profile"
  on public.user_profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Read/update/delete own profile
create policy "Users read own profile"
  on public.user_profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Users update own profile"
  on public.user_profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- workout_sessions
create policy "Users manage own sessions"
  on public.workout_sessions for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- workout_sets
create policy "Users manage own sets"
  on public.workout_sets for all
  to authenticated
  using (
    session_id in (
      select id from public.workout_sessions where user_id = auth.uid()
    )
  )
  with check (
    session_id in (
      select id from public.workout_sessions where user_id = auth.uid()
    )
  );
