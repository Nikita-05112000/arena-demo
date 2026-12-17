-- Abhijit Dehury is the Founder (not Co-founder) & CEO. Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (select jsonb_agg(
         case when e->>'name' = 'Abhijit Dehury'
              then jsonb_set(e, '{role}', '"Founder & CEO"')
              else e end
         order by ord)
       from jsonb_array_elements(data->'members') with ordinality as t(e, ord))
    ),
    updated_at = now()
where key = 'team'
  and exists (select 1 from jsonb_array_elements(data->'members') e
              where e->>'name' = 'Abhijit Dehury' and e->>'role' <> 'Founder & CEO');
