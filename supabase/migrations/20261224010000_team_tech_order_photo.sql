-- Tech team order and Nikita Maharana profile photo.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when e->>'name' = 'Nikita Maharana'
              then jsonb_set(e, '{photo}', '"/profile-picture/nikita-maharana.jpeg"')
            else e
          end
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
                  when 'Nikita Maharana' then 3
                  when 'Divyakant Pradhan' then 4
                  when 'Shreya Samanta' then 5
                  else 100
                end
              else ord
            end
        )
        from jsonb_array_elements(
          case
            when data->'members' is not null then data->'members'
            else '[]'::jsonb
          end
        ) with ordinality as t(e, ord)
      )
    ),
    updated_at = now()
where key = 'team';
