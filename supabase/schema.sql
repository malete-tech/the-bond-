-- =============================================================================
-- KWASU Tech Festival 2027: THE BOND — Supabase Postgres Schema
-- Run this migration inside your Supabase SQL Editor when ready to connect live.
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Free Festival Registrations (No Ticket Sales)
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  email text not null,
  phone text,
  organization text not null,
  category text not null check (category in ('student', 'alumni', 'faculty', 'industry', 'community', 'guest')),
  attendance_day text not null check (attendance_day in ('both', 'day_one', 'day_two')),
  accessibility_notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_registrations_email on public.registrations (email);
create index if not exists idx_registrations_created_at on public.registrations (created_at desc);

alter table public.registrations enable row level security;

revoke all privileges on table public.registrations from anon, authenticated;
grant insert on table public.registrations to anon, authenticated;

drop policy if exists "Allow public registration insert" on public.registrations;
create policy "Allow public registration insert"
  on public.registrations
  for insert
  to anon, authenticated
  with check (true);

-- 2. THE BOND Hackathon Applications (Individuals & Teams of 3-5)
create table if not exists public.hackathon_applications (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  participation_mode text not null check (participation_mode in ('individual', 'team')),
  team_name text,
  lead_name text not null,
  email text not null,
  phone text,
  track text not null check (track in ('campus_innovation', 'african_solutions', 'open_innovation')),
  primary_skill text not null,
  team_size integer not null check (team_size between 1 and 5),
  project_concept text not null,
  uses_ai boolean not null default false,
  status text not null default 'submitted' check (status in ('submitted', 'verified', 'matched', 'finalist', 'winner')),
  created_at timestamptz not null default now()
);

create index if not exists idx_hackathon_track on public.hackathon_applications (track);
create index if not exists idx_hackathon_status on public.hackathon_applications (status);
create index if not exists idx_hackathon_created_at on public.hackathon_applications (created_at desc);

alter table public.hackathon_applications enable row level security;

revoke all privileges on table public.hackathon_applications from anon, authenticated;
grant insert on table public.hackathon_applications to anon, authenticated;

drop policy if exists "Allow public hackathon application insert" on public.hackathon_applications;
create policy "Allow public hackathon application insert"
  on public.hackathon_applications
  for insert
  to anon, authenticated
  with check (status = 'submitted');

-- 3. Partner, Exhibitor, Speaker, Mentor, Judge & Volunteer Inquiries
create table if not exists public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  name text not null,
  email text not null,
  organization text not null,
  role text not null check (role in ('partner_sponsor', 'exhibitor', 'volunteer', 'mentor_judge', 'speaker', 'media')),
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_partner_role on public.partner_inquiries (role);
alter table public.partner_inquiries enable row level security;

revoke all privileges on table public.partner_inquiries from anon, authenticated;
grant insert on table public.partner_inquiries to anon, authenticated;

drop policy if exists "Allow public partner inquiry insert" on public.partner_inquiries;
create policy "Allow public partner inquiry insert"
  on public.partner_inquiries
  for insert
  to anon, authenticated
  with check (true);

-- 4. Save-the-Date Email Alerts (while 2027 dates are TBA)
create table if not exists public.date_alerts (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  email text not null,
  interest text not null default 'all' check (interest in ('all', 'hackathon', 'day_one', 'day_two')),
  created_at timestamptz not null default now()
);

create index if not exists idx_date_alerts_email on public.date_alerts (email);
alter table public.date_alerts enable row level security;

revoke all privileges on table public.date_alerts from anon, authenticated;
grant insert on table public.date_alerts to anon, authenticated;

drop policy if exists "Allow public date alert insert" on public.date_alerts;
create policy "Allow public date alert insert"
  on public.date_alerts
  for insert
  to anon, authenticated
  with check (true);

-- 5. CMS-Ready Speakers, Judges & Board of Trustees (Public read when published)
create table if not exists public.speakers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role_title text not null,
  organization text,
  group_type text not null check (group_type in ('trustee', 'panel_one', 'panel_two', 'judge', 'mentor')),
  avatar_url text,
  bio text,
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.speakers enable row level security;

revoke all privileges on table public.speakers from anon, authenticated;
grant select on table public.speakers to anon, authenticated;

drop policy if exists "Public can view published speakers" on public.speakers;
create policy "Public can view published speakers"
  on public.speakers
  for select
  to anon, authenticated
  using (is_published = true);

-- 6. CMS-Ready Agenda Items (Public read when published)
create table if not exists public.agenda_items (
  id uuid primary key default gen_random_uuid(),
  day text not null check (day in ('day_one', 'day_two')),
  time_label text,
  title text not null,
  tag text not null,
  stage text not null,
  description text not null,
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.agenda_items enable row level security;

revoke all privileges on table public.agenda_items from anon, authenticated;
grant select on table public.agenda_items to anon, authenticated;

drop policy if exists "Public can view published agenda items" on public.agenda_items;
create policy "Public can view published agenda items"
  on public.agenda_items
  for select
  to anon, authenticated
  using (is_published = true);
