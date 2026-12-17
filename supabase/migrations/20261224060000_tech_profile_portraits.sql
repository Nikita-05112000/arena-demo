-- Assign the existing portraits to Subham and Dibyakant without changing other profile data.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case e->>'name'
            when 'Subham Choudhury'
              then jsonb_set(e, '{photo}', '"/profile-picture/shubham-choudhury.jpeg"')
            when 'Dibyakant Pradhan'
              then jsonb_set(e, '{photo}', '"/profile-picture/divyakant-pradhan.jpeg"')
            else e
          end
          order by ord
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team'
  and data->'members' is not null;
