create extension if not exists "pgcrypto";

create table if not exists public.stayaway_otp (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  otp text not null,
  expires_at timestamptz not null,
  is_used boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_stayaway_otp_phone on public.stayaway_otp (phone);
create index if not exists idx_stayaway_otp_phone_otp_used on public.stayaway_otp (phone, otp, is_used);

create table if not exists public.stayaway_users (
  id uuid primary key default gen_random_uuid(),
  phone text not null unique,
  full_name text,
  username text unique,
  role text not null default 'user',
  trust_score integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at_timestamp()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_stayaway_users_updated_at on public.stayaway_users;
create trigger trg_stayaway_users_updated_at
before update on public.stayaway_users
for each row
execute function public.set_updated_at_timestamp();

alter table public.stayaway_otp enable row level security;
alter table public.stayaway_users enable row level security;
