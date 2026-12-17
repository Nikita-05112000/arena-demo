-- Landing page manager (sys-arena.co.in/app), Phase 1: owner accounts and login history.
-- Shared Supabase project with the event platform: copy this file into "System dd/supabase/migrations" too.
-- Owners sign in with a username; the auth user behind it has an email that only the server looks up.

create extension if not exists citext;

create table public.cms_owners (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username citext not null unique check (username ~ '^[A-Za-z0-9_.]{3,32}$'),
  display_name text not null check (char_length(display_name) between 2 and 80),
  title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger cms_owners_updated_at before update on public.cms_owners
  for each row execute function public.set_updated_at();

-- True only for an owner who finished two-step verification in this session (AAL2).
create or replace function public.is_cms_owner()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.cms_owners where user_id = auth.uid())
    and coalesce(auth.jwt() ->> 'aal', '') = 'aal2';
$$;
revoke execute on function public.is_cms_owner from public, anon;
grant execute on function public.is_cms_owner to authenticated;

alter table public.cms_owners enable row level security;
revoke all on public.cms_owners from anon, authenticated;
grant select on public.cms_owners to authenticated;
-- An owner can always read their own row (needed before two-step verification), and all rows after it.
create policy "cms_owners: read" on public.cms_owners for select to authenticated
  using (user_id = auth.uid() or public.is_cms_owner());
-- No insert/update/delete policies: owners are added with scripts/create-owner.ts (service role).
