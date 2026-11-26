-- ============================================================================
-- SecureHer database schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query).
-- Security model: Row-Level Security (RLS) is ON for every table and DENIES by
-- default. A user can only ever read/write rows where user_id = their own id.
-- ============================================================================

-- ── Enums ────────────────────────────────────────────────────────────────
create type incident_type as enum (
  'harassment', 'doxxing', 'phishing', 'scam',
  'account_compromise', 'stalking', 'impersonation', 'other'
);

create type severity_level as enum ('low', 'medium', 'high', 'critical');

create type incident_status as enum ('new', 'in_progress', 'resolved');

-- ── Incidents (Feature 4 — the core) ─────────────────────────────────────
create table if not exists public.incidents (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users (id) on delete cascade,
  type              incident_type not null,
  description       text not null check (char_length(description) between 10 and 5000),
  severity          severity_level not null default 'medium',
  status            incident_status not null default 'new',
  ai_first_response jsonb,          -- { steps: string[], summary: string, source: 'ai'|'fallback' }
  classified_by     text not null default 'fallback',  -- 'ai' | 'fallback'
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists incidents_user_id_created_idx
  on public.incidents (user_id, created_at desc);

-- ── Risk assessments (Feature 1) ─────────────────────────────────────────
create table if not exists public.assessments (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users (id) on delete cascade,
  answers         jsonb not null,
  score           smallint not null check (score between 0 and 100),
  recommendations jsonb not null default '[]'::jsonb,
  created_at      timestamptz not null default now()
);

create index if not exists assessments_user_id_created_idx
  on public.assessments (user_id, created_at desc);

-- ── keep updated_at fresh on incidents ───────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger incidents_touch_updated_at
  before update on public.incidents
  for each row execute function public.touch_updated_at();

-- ============================================================================
-- Row-Level Security
-- ============================================================================
alter table public.incidents  enable row level security;
alter table public.assessments enable row level security;

-- Incidents: owner-only access.
create policy "incidents_select_own" on public.incidents
  for select using (auth.uid() = user_id);

create policy "incidents_insert_own" on public.incidents
  for insert with check (auth.uid() = user_id);

create policy "incidents_update_own" on public.incidents
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "incidents_delete_own" on public.incidents
  for delete using (auth.uid() = user_id);

-- Assessments: owner-only access.
create policy "assessments_select_own" on public.assessments
  for select using (auth.uid() = user_id);

create policy "assessments_insert_own" on public.assessments
  for insert with check (auth.uid() = user_id);

create policy "assessments_delete_own" on public.assessments
  for delete using (auth.uid() = user_id);

-- ============================================================================
-- Anonymous scam reports: see supabase/scam_reports.sql (run it after this file).
-- ============================================================================
