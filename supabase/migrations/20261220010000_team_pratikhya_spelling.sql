-- Correct the spelling of a Tech team member: "Pratiksha Sahoo" -> "Pratikhya Sahoo".
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (select jsonb_agg(
         case when e->>'name' = 'Pratiksha Sahoo'
              then jsonb_set(e, '{name}', '"Pratikhya Sahoo"')
              else e end
         order by ord)
       from jsonb_array_elements(data->'members') with ordinality as t(e, ord))
    ),
    updated_at = now()
where key = 'team'
  and exists (select 1 from jsonb_array_elements(data->'members') e where e->>'name' = 'Pratiksha Sahoo');
