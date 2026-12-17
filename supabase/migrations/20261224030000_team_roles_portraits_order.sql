-- Correct the Tech team roles, names, portrait, and display order.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          (
            case
              when e->>'name' in ('Shubham Choudhury', 'Subham Choudhury')
                then jsonb_set(e, '{name}', '"Subham Choudhury"')
              when e->>'name' in ('Divyakant Pradhan', 'Dibyakant Pradhan')
                then jsonb_set(e, '{name}', '"Dibyakant Pradhan"')
              else e
            end
          )
          order by
            case e->>'group'
              when 'Founders' then 1
              when 'Tech' then 2
              when 'Media' then 3
              when 'Editor' then 4
              when 'Anchors' then 5
              else 6
            end,
            case
              when e->>'group' = 'Tech' then
                case e->>'name'
                  when 'Pratikhya Sahoo' then 1
                  when 'Shubham Choudhury' then 2
                  when 'Subham Choudhury' then 2
                  when 'Nikita Maharana' then 3
                  when 'Divyakant Pradhan' then 4
                  when 'Dibyakant Pradhan' then 4
                  when 'Shreya Samanta' then 5
                  else 100
                end
              else ord
            end
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team';

update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when e->>'name' = 'Nikita Maharana'
              then jsonb_set(
                jsonb_set(e, '{role}', '"Developer"'),
                '{photo}',
                '"/nikita-maharana.jpeg"'
              )
            else e
          end
          order by ord
        )
        from jsonb_array_elements(data->'members') with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team';
