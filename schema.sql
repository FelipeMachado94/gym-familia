-- Pegar y ejecutar una sola vez en Supabase: SQL Editor > New query > Run.
create table if not exists public.entries (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null,
  kind text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  unique (user_id, key)
);

alter table public.entries enable row level security;

create policy "ver lo propio" on public.entries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear lo propio" on public.entries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "editar lo propio" on public.entries
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "borrar lo propio" on public.entries
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.entries from anon;
grant select, insert, update, delete on public.entries to authenticated;
