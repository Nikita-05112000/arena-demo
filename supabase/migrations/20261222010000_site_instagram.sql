-- Official Instagram profile (the one linked from event.sys-arena.co.in), so the landing page shows it.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(data, '{instagramUrl}', '"https://www.instagram.com/sys_arena_pvt_ltd/"'),
    updated_at = now()
where key = 'site'
  and coalesce(data->>'instagramUrl', '') = '';
