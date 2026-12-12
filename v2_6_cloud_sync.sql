
-- Olami Niholi Tursunzoda: cloud sync + roles migration
-- Run in Supabase SQL Editor. Does not modify existing marketplace_listings.
create extension if not exists pgcrypto;

create table if not exists public.user_app_data (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null check (entity_type in ('field','seedling_batch','seedling_check','finance','reminder','catalog_note')),
  record_id text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id, entity_type, record_id)
);
alter table public.user_app_data enable row level security;
drop policy if exists user_app_data_select_own on public.user_app_data;
create policy user_app_data_select_own on public.user_app_data
for select to authenticated using (user_id = auth.uid());
drop policy if exists user_app_data_insert_own on public.user_app_data;
create policy user_app_data_insert_own on public.user_app_data
for insert to authenticated with check (user_id = auth.uid());
drop policy if exists user_app_data_update_own on public.user_app_data;
create policy user_app_data_update_own on public.user_app_data
for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists user_app_data_delete_own on public.user_app_data;
create policy user_app_data_delete_own on public.user_app_data
for delete to authenticated using (user_id = auth.uid());

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  phone text,
  role text not null default 'farmer' check (role in ('farmer','agronomist','seller','admin')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists profiles_read_own on public.profiles;
create policy profiles_read_own on public.profiles for select to authenticated using (id=auth.uid());
drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles for insert to authenticated with check (id=auth.uid() and role='farmer');
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid() and role='farmer');

grant select,insert,update,delete on public.user_app_data to authenticated;
grant select,insert,update on public.profiles to authenticated;
