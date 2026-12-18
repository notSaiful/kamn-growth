create table if not exists public.bidnava_reservations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text not null,
  email text not null,
  role text not null,
  monthly_bids text not null,
  indicative_plan text not null check (indicative_plan in ('4999','9999','unsure')),
  nonbinding_intent boolean not null check (nonbinding_intent),
  contact_consent boolean not null check (contact_consent),
  consent_at timestamptz not null,
  consent_version text not null,
  unique(email,company)
);
alter table public.bidnava_reservations enable row level security;
revoke all on public.bidnava_reservations from PUBLIC, anon, authenticated;
-- Server service role only; no public read/write policies.
grant select,insert,update on public.bidnava_reservations to service_role;
