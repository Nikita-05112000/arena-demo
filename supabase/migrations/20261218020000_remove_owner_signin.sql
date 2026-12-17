-- Removes the /app owner sign-in (decided 2026-12-14). Its code was taken out of the site the same day.
-- Shared Supabase project with the event platform: nothing here touches the event site's tables.
-- Kept: public.set_updated_at() (enquiries and cms_content use it), cms_content, enquiries.
-- NOT reversible: the owner account, its two-step setup and the sign-in history are deleted.
-- Re-running 20261216020000_cms_owners.sql and 20261216030000_cms_logins.sql brings back the empty
-- structure only.

begin;

-- 1. The owner account(s): signs them out everywhere and removes their two-step factor.
--    Only accounts listed as landing page owners, and only if they hold no event-site role.
delete from auth.users u
where u.id in (select user_id from public.cms_owners)
  and not exists (select 1 from public.admin_roles a where a.user_id = u.id);

-- 2. Sign-in history and session tools.
drop function if exists public.cms_revoke_session(uuid);
drop function if exists public.cms_list_sessions();
drop table if exists public.cms_login_events;

-- 3. Owner list. No "cascade": if anything else still uses these, this fails and nothing changes.
drop table if exists public.cms_owners;
drop function if exists public.is_cms_owner();

commit;
