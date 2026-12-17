-- Landing page manager, Phase 1: login history, lockout data and session management.

create table public.cms_login_events (
  id uuid primary key default gen_random_uuid(),
  username citext not null,
  user_id uuid references auth.users (id) on delete set null,
  -- password_ok: right password, waiting for the code. success: fully signed in. The rest are failures.
  outcome text not null check (outcome in ('success', 'password_ok', 'bad_password', 'unknown_user', 'bad_code', 'locked')),
  ip inet,
  user_agent text check (char_length(user_agent) <= 500),
  new_device boolean not null default false,
  created_at timestamptz not null default now()
);
create index cms_login_events_username_time_idx on public.cms_login_events (username, created_at desc);
create index cms_login_events_ip_time_idx on public.cms_login_events (ip, created_at desc);

alter table public.cms_login_events enable row level security;
revoke all on public.cms_login_events from anon, authenticated;
grant select on public.cms_login_events to authenticated;
create policy "cms_login_events: owners read" on public.cms_login_events for select to authenticated
  using (public.is_cms_owner());
-- Rows are written only by the server with the service role. Never updated or deleted from the app.

-- Every owner's signed-in devices. Owners only, after two-step verification.
create or replace function public.cms_list_sessions()
returns table (
  session_id uuid,
  user_id uuid,
  display_name text,
  created_at timestamptz,
  last_active timestamptz,
  aal text,
  ip text,
  user_agent text
)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_cms_owner() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  return query
    select s.id, s.user_id, o.display_name, s.created_at,
           coalesce(s.refreshed_at, s.updated_at, s.created_at),
           s.aal::text, host(s.ip), s.user_agent
    from auth.sessions s
    join public.cms_owners o on o.user_id = s.user_id
    where s.not_after is null or s.not_after > now()
    order by coalesce(s.refreshed_at, s.updated_at, s.created_at) desc;
end;
$$;
revoke execute on function public.cms_list_sessions from public, anon;
grant execute on function public.cms_list_sessions to authenticated;

-- Signs one owner device out by deleting its session (its refresh token stops working at once;
-- the short-lived access token expires within the JWT expiry window).
create or replace function public.cms_revoke_session(p_session_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_cms_owner() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  delete from auth.sessions s
  using public.cms_owners o
  where s.id = p_session_id and o.user_id = s.user_id;
end;
$$;
revoke execute on function public.cms_revoke_session from public, anon;
grant execute on function public.cms_revoke_session to authenticated;
