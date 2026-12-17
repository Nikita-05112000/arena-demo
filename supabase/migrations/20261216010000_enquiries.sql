-- Landing page (sys-arena.co.in) contact form enquiries.
-- Belongs in the platform repo's supabase/migrations too, since both sites share one Supabase project.
-- Anonymous visitors may only insert. Nobody reads through the anon key; founders read via the dashboard
-- or the platform's admin (founder role).

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text not null check (phone ~ '^(\+91|0)?[6-9][0-9]{9}$'),
  message text not null check (char_length(message) between 10 and 2000),
  source text not null default 'landing',
  handled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);

-- set_updated_at() comes from the platform's foundation migration; define it if this runs on its own.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger enquiries_updated_at before update on public.enquiries
  for each row execute function public.set_updated_at();

alter table public.enquiries enable row level security;

-- Insert only, and only the visitor's own fields: handled/source/timestamps keep their defaults.
revoke all on public.enquiries from anon, authenticated;
grant insert (name, email, phone, message) on public.enquiries to anon, authenticated;

create policy "enquiries: anyone can submit" on public.enquiries for insert to anon, authenticated
  with check (source = 'landing' and handled = false);
