-- ============================================================================
-- Anonymous scam reports (powers "scams reported in Uganda this week").
-- Already ran schema.sql before? Run just this file in the Supabase SQL Editor.
--
-- Privacy: we store ONLY the type of scam and the time. No message text, no
-- sender, no user id. Nobody can read the rows through the API; the public can
-- only get the weekly COUNT through the function below.
-- ============================================================================

create table if not exists public.scam_reports (
  id         uuid primary key default gen_random_uuid(),
  category   text not null check (category in (
    'wrong-transfer', 'fake-promo', 'job-abroad', 'loan-app',
    'hacked-relative', 'sim-swap', 'fake-grant', 'sextortion', 'other'
  )),
  created_at timestamptz not null default now()
);

create index if not exists scam_reports_created_idx
  on public.scam_reports (created_at desc);

alter table public.scam_reports enable row level security;

-- Anyone (logged in or not) may ADD a report. There is no select policy, so
-- nobody can list the rows.
drop policy if exists "scam_reports_insert_anyone" on public.scam_reports;
create policy "scam_reports_insert_anyone" on public.scam_reports
  for insert to anon, authenticated with check (true);

-- The only thing the public can read: how many reports in the last 7 days.
create or replace function public.scam_reports_this_week()
returns bigint
language sql
security definer
set search_path = public
as $$
  select count(*) from public.scam_reports
  where created_at > now() - interval '7 days';
$$;

revoke all on function public.scam_reports_this_week() from public;
grant execute on function public.scam_reports_this_week() to anon, authenticated;
