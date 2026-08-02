-- JADEDOIAZ.COM starter schema (Supabase/PostgreSQL)
-- Review and adapt before production. Run in a new project/migration.

create extension if not exists pgcrypto;

create type public.app_role as enum ('MEMBER', 'MODERATOR', 'EDITOR', 'ADMIN');
create type public.membership_tier as enum ('FREE', 'VIBE');
create type public.moderation_status as enum ('DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'SUSPENDED');
create type public.ledger_kind as enum ('CREDIT_EARN', 'CREDIT_SPEND', 'TOKEN_EARN', 'TOKEN_SPEND', 'ADMIN_ADJUSTMENT');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 80),
  bio text check (char_length(bio) <= 800),
  role public.app_role not null default 'MEMBER',
  is_adult_attested boolean not null default false,
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profile_photos (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null unique,
  alt_text text check (char_length(alt_text) <= 240),
  sort_order smallint not null default 0,
  moderation_status public.moderation_status not null default 'PENDING',
  created_at timestamptz not null default now()
);

create or replace function public.enforce_profile_photo_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.profile_photos where profile_id = new.profile_id) >= 20 then
    raise exception 'Profile photo limit of 20 reached';
  end if;
  return new;
end;
$$;

create trigger profile_photo_limit
before insert on public.profile_photos
for each row execute function public.enforce_profile_photo_limit();

create table public.memberships (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  tier public.membership_tier not null default 'FREE',
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  stripe_price_id text,
  stripe_status text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.wallets (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  credit_balance bigint not null default 0 check (credit_balance >= 0),
  token_balance bigint not null default 0 check (token_balance >= 0),
  updated_at timestamptz not null default now()
);

create table public.ledger_entries (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  kind public.ledger_kind not null,
  amount bigint not null check (amount <> 0),
  idempotency_key text not null unique,
  source_type text not null,
  source_id text,
  note text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.classifieds (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 120),
  body text not null check (char_length(body) between 20 and 4000),
  category text not null,
  city text,
  region text,
  moderation_status public.moderation_status not null default 'DRAFT',
  published_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ad_proposals (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  contact_email text not null,
  website_url text,
  proposed_budget numeric(12,2),
  campaign_summary text not null,
  evidence_notes text,
  moderation_status public.moderation_status not null default 'PENDING',
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  locale text not null default 'en',
  consent_source text not null,
  consented_at timestamptz not null default now(),
  unsubscribed_at timestamptz,
  resend_contact_id text unique
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.profile_photos enable row level security;
alter table public.memberships enable row level security;
alter table public.wallets enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.classifieds enable row level security;
alter table public.ad_proposals enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles readable by owner"
on public.profiles for select
to authenticated
using (id = auth.uid());

create policy "profiles editable by owner"
on public.profiles for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

create policy "photos readable by owner"
on public.profile_photos for select
to authenticated
using (profile_id = auth.uid());

create policy "photos insertable by owner"
on public.profile_photos for insert
to authenticated
with check (profile_id = auth.uid());

create policy "photos deletable by owner"
on public.profile_photos for delete
to authenticated
using (profile_id = auth.uid());

create policy "membership readable by owner"
on public.memberships for select
to authenticated
using (profile_id = auth.uid());

create policy "wallet readable by owner"
on public.wallets for select
to authenticated
using (profile_id = auth.uid());

create policy "ledger readable by owner"
on public.ledger_entries for select
to authenticated
using (profile_id = auth.uid());

create policy "classifieds public when approved"
on public.classifieds for select
to anon, authenticated
using (moderation_status = 'APPROVED' and published_at <= now() and (expires_at is null or expires_at > now()));

create policy "classified owner can read own"
on public.classifieds for select
to authenticated
using (owner_id = auth.uid());

create policy "classified owner can create"
on public.classifieds for insert
to authenticated
with check (owner_id = auth.uid());

create policy "classified owner can update drafts"
on public.classifieds for update
to authenticated
using (owner_id = auth.uid() and moderation_status in ('DRAFT', 'REJECTED'))
with check (owner_id = auth.uid() and moderation_status in ('DRAFT', 'PENDING'));

-- Do not create client-side INSERT/UPDATE policies for memberships, wallets,
-- ledger_entries, ad moderation, or audit logs. Use trusted server routes/service role.
