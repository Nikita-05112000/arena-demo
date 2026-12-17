-- Add Tech team profile summaries and preserve the verified member order.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          (
            case e->>'name'
              when 'Pratikhya Sahoo' then
                jsonb_set(e, '{bio}', '"Tests event pages and platform features, checks responsive behavior, reports defects, and helps keep releases reliable."')
              when 'Shubham Choudhury' then
                jsonb_set(
                  jsonb_set(e, '{name}', '"Subham Choudhury"'),
                  '{bio}',
                  '"Works on website features and platform development, with a focus on dependable interfaces and practical user experiences."'
                )
              when 'Subham Choudhury' then
                jsonb_set(e, '{bio}', '"Works on website features and platform development, with a focus on dependable interfaces and practical user experiences."')
              when 'Nikita Maharana' then
                jsonb_set(
                  jsonb_set(
                    jsonb_set(e, '{role}', '"Developer"'),
                    '{photo}',
                    '"/nikita-maharana.jpeg"'
                  ),
                  '{bio}',
                  '"Develops and maintains SYS-Arena digital experiences across the web, contributing to feature implementation and platform improvements."'
                )
              when 'Divyakant Pradhan' then
                jsonb_set(
                  jsonb_set(e, '{name}', '"Dibyakant Pradhan"'),
                  '{bio}',
                  '"Reviews features and end-to-end flows, validates bug fixes, and supports quality checks before releases."'
                )
              when 'Dibyakant Pradhan' then
                jsonb_set(e, '{bio}', '"Reviews features and end-to-end flows, validates bug fixes, and supports quality checks before releases."')
              when 'Shreya Samanta' then
                jsonb_set(e, '{bio}', '"Builds and improves web features for the SYS-Arena platform, supporting development across event and community experiences."')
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
      '{primary}',
      '{"label":"Explore Events","href":"#events"}'::jsonb
    ),
    updated_at = now()
where key = 'hero';
