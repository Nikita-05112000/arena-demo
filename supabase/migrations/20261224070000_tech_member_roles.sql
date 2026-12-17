-- Correct the Tech Team roles for Pratikhya and Shreya without altering other profile data.
-- Safe to run more than once.
update public.cms_content
set data = jsonb_set(
      data,
      '{members}',
      (
        select jsonb_agg(
          case
            when e->>'group' = 'Tech' and e->>'name' = 'Pratikhya Sahoo'
              then jsonb_set(
                jsonb_set(e, '{role}', '"Developer"'),
                '{bio}',
                '"Builds and improves SYS-Arena platform features, supporting reliable interfaces and user experiences."'
              )
            when e->>'group' = 'Tech' and e->>'name' = 'Shreya Samanta'
              then jsonb_set(
                jsonb_set(e, '{role}', '"QA Tester"'),
                '{bio}',
                '"Tests platform features and end-to-end flows, reports defects, and helps ensure reliable event and community experiences."'
              )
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
