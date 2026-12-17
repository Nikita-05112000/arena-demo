-- Landing page manager, Phase 2: landing page content as editable data.
-- Shared Supabase project with the event platform: copy this file into "System dd/supabase/migrations" too.
-- One row per page block (site settings, navigation, each section, footer). The app checks each
-- block against its schema and falls back to the built-in version if a block is missing or invalid.
-- The one-time import of today's content is the next migration (20261217010100_cms_content_seed.sql).

create table public.cms_content (
  key text primary key check (key in (
    'site', 'layout', 'nav', 'hero', 'marquee', 'services', 'events', 'games',
    'why', 'partners', 'about', 'team', 'cta', 'contact', 'footer'
  )),
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

create trigger cms_content_updated_at before update on public.cms_content
  for each row execute function public.set_updated_at();

alter table public.cms_content enable row level security;
revoke all on public.cms_content from anon, authenticated;

-- Everything here is shown on the public page anyway.
grant select on public.cms_content to anon, authenticated;
create policy "cms_content: public read" on public.cms_content for select to anon, authenticated
  using (true);

-- Writes: none yet from browser keys. Phase 3 adds editing for verified owners (is_cms_owner()).
