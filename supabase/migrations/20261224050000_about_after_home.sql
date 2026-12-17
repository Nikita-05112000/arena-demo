-- Move About Us directly after Home while preserving section visibility and all other order.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{sections}',
      (
        select jsonb_agg(
          section
          order by
            case section->>'id'
              when 'hero' then 1
              when 'about' then 2
              else 3
            end,
            ord
        )
        from jsonb_array_elements(data->'sections') with ordinality as t(section, ord)
      )
    ),
    updated_at = now()
where key = 'layout'
  and data->'sections' is not null;
