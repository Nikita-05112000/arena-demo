-- Keep navbar and hero action labels consistent.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{cta}',
      '{"label":"Explore Events","href":"https://event.sys-arena.co.in"}'::jsonb
    ),
    updated_at = now()
where key = 'nav';

update public.cms_content
set data = jsonb_set(
      jsonb_set(
        data,
        '{primary}',
        '{"label":"Explore Events","href":"https://event.sys-arena.co.in"}'::jsonb
      ),
        '{secondary}',
        '{"label":"Explore Esports","href":"#games"}'::jsonb
      ),
    updated_at = now()
where key = 'hero';
