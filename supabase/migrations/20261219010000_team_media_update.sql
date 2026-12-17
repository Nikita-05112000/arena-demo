-- Media team: rename "Shubham Prakash" to "Subha Prakash" and add "P. Sonali Patra"
-- as Photographer. Safe to run more than once.
with m as (
  select t.e, t.ord::numeric as ord
  from public.cms_content c,
       jsonb_array_elements(c.data->'members') with ordinality as t(e, ord)
  where c.key = 'team'
),
renamed as (
  select case
           when e->>'name' = 'Shubham Prakash' and e->>'group' = 'Media'
             then jsonb_set(e, '{name}', '"Subha Prakash"')
           else e
         end as e,
         ord
  from m
),
added as (
  select e, ord from renamed
  union all
  select '{"name":"P. Sonali Patra","role":"Photographer","group":"Media","photo":"","link":"","visible":true}'::jsonb,
         coalesce((select max(ord) from m where e->>'group' = 'Media'), (select max(ord) from m)) + 0.5
  where not exists (select 1 from m where e->>'name' = 'P. Sonali Patra')
)
update public.cms_content
set data = jsonb_set(data, '{members}', (select jsonb_agg(e order by ord) from added)),
    updated_at = now()
where key = 'team';
