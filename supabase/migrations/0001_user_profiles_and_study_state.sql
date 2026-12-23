-- Accounts and cross-device study sync.
--
-- Already live: this is the SQL recorded in the hosted project as migration 20261223204245
-- (create_user_profiles_and_study_state). Kept here so a new project can be built from the repo.
-- Do not push it to the hosted project again; the policies already exist there.

-- Profiles table (ready for future plans/tiers)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  plan text not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Synced study state per user (progress, sessions, binder, settings, theme)
create table if not exists public.user_study_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  sessions jsonb not null default '[]'::jsonb,
  binder jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  theme text not null default 'system',
  updated_at timestamptz not null default now()
);

alter table public.user_study_state enable row level security;

create policy "Users can view their own study state"
  on public.user_study_state for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own study state"
  on public.user_study_state for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own study state"
  on public.user_study_state for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own study state"
  on public.user_study_state for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists user_study_state_set_updated_at on public.user_study_state;
create trigger user_study_state_set_updated_at
  before update on public.user_study_state
  for each row execute function public.set_updated_at();

-- Auto-create profile row on new user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
