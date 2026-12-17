-- Unify the About section and focus Events without discarding CMS-managed blocks.
-- Safe to run more than once.

update public.cms_content
set data = jsonb_set(
      data,
      '{sections}',
      (
        select jsonb_agg(
          case
            when section->>'id' in ('intro', 'why')
              then jsonb_set(section, '{visible}', 'false'::jsonb)
            else section
          end
          order by
            case section->>'id'
              when 'hero' then 1
              when 'marquee' then 2
              when 'about' then 3
              when 'intro' then 4
              when 'services' then 5
              when 'events' then 6
              when 'games' then 7
              when 'why' then 8
              when 'partners' then 9
              when 'team' then 10
              when 'faq' then 11
              when 'cta' then 12
              when 'contact' then 13
              else 14
            end,
            ord
        )
        from jsonb_array_elements(data->'sections') with ordinality as t(section, ord)
      )
    )
where key = 'layout'
  and data->'sections' is not null;

update public.cms_content
set data = data || jsonb_build_object(
      'label', 'ABOUT SYS-ARENA',
      'title', 'Where *Technology Meets Competitive Gaming*',
      'body', 'SYS-Arena is a team of developers, creators and anchors based in Odisha. The people who plan your event are the same people who build its website, film it and host it on stage, so nothing gets lost between teams.' || E'\n\n' ||
        'Started in 2026, SYS-Arena aims to give players and colleges in Odisha well-organised tournaments, fests, hackathons, workshops, seminars and webinars.',
      'pillars', jsonb_build_array(
        jsonb_build_object('icon', 'code', 'title', 'Developers', 'text', 'Build event websites, platforms and applications.'),
        jsonb_build_object('icon', 'clapperboard', 'title', 'Creators', 'text', 'Shoot, edit and publish photos, videos and reels.'),
        jsonb_build_object('icon', 'mic', 'title', 'Anchors', 'text', 'Host the stage, live streams and voice-overs.')
      ),
      'founded', '2026'
    )
where key = 'about';

update public.cms_content
set data = jsonb_set(
      jsonb_set(
        data || jsonb_build_object(
          'intro', 'Where Technology Meets Competitive Gaming. Esports, tech fests, hackathons, workshops, seminars and webinars from Odisha, open to everyone.'
        ),
        '{facts}',
        (
          select jsonb_agg(
            case
              when fact->>'text' ilike '%6%PM%10%PM%' or fact->>'text' ilike '%6–10 PM%'
                then jsonb_set(fact, '{text}', '"Online gaming"'::jsonb)
              else fact
            end
            order by ord
          )
          from jsonb_array_elements(data->'facts') with ordinality as t(fact, ord)
        )
      ),
      '{chips}',
      (
        select jsonb_agg(
          case
            when chip #>> '{}' ilike '%daily game%'
              then '"Online games"'::jsonb
            else chip
          end
          order by ord
        )
        from jsonb_array_elements(data->'chips') with ordinality as t(chip, ord)
      )
    )
where key = 'hero';

update public.cms_content
set data = jsonb_set(
      data,
      '{items}',
      (
        select jsonb_agg(
          case
            when item #>> '{}' ilike '%6–10 PM%'
              then '"Online games"'::jsonb
            else item
          end
          order by ord
        )
        from jsonb_array_elements(data->'items') with ordinality as t(item, ord)
      )
    )
where key = 'marquee';

update public.cms_content
set data = jsonb_set(
      data || jsonb_build_object(
        'label', 'Services',
        'title', 'Digital & Creative *Services*',
        'intro', 'Websites, apps and media that support events, teams and communities.'
      ),
      '{groups}',
      (
        select jsonb_agg(
          case
            when lower(group_data->>'name') = 'events' then
              jsonb_build_object(
                'name', 'Events',
                'items', jsonb_build_array(
                  jsonb_build_object('icon', 'trophy', 'title', 'Esports Tournaments', 'text', 'Online and on-ground competitions with brackets, rules, teams and results.', 'tag', ''),
                  jsonb_build_object('icon', 'graduation-cap', 'title', 'Hackathons & Tech Fests', 'text', 'Campus events where students collaborate, compete and build.', 'tag', ''),
                  jsonb_build_object('icon', 'presentation', 'title', 'Learning & Knowledge', 'text', 'Workshops, seminars and webinars that share practical skills and ideas.', 'tag', ''),
                  jsonb_build_object('icon', 'party-popper', 'title', 'Event Management', 'text', 'Planning, stage decoration, anchoring, hosting and live event coverage.', 'tag', '')
                )
              )
            else group_data
          end
          order by ord
        )
        from jsonb_array_elements(data->'groups') with ordinality as t(group_data, ord)
      )
    )
where key = 'services';

update public.cms_content
set data = data || jsonb_build_object(
      'label', 'Events',
      'title', 'Explore Our *Events*',
      'intro', 'Explore competitions, campus events and learning opportunities.',
      'empty', 'No events are open for registration right now. Visit the event site for updates.'
    )
where key = 'events';

update public.cms_content
set data = data || jsonb_build_object(
      'label', 'Games we run',
      'title', 'Games We *Run*',
      'intro', 'Explore the games our community plays.',
      'items', jsonb_build_array(
        jsonb_build_object('name', 'COD Mobile', 'full', 'Call of Duty: Mobile', 'badge', '', 'accent', 'violet'),
        jsonb_build_object('name', 'BGMI', 'full', 'Battlegrounds Mobile India', 'badge', '', 'accent', 'cyan'),
        jsonb_build_object('name', 'Free Fire', 'full', 'Free Fire', 'badge', '', 'accent', 'fuchsia'),
        jsonb_build_object('name', 'Valorant', 'full', 'Valorant', 'badge', '', 'accent', 'indigo')
      )
    )
where key = 'games';

update public.cms_content
set data = data || jsonb_build_object(
      'label', 'For colleges and brands',
      'title', 'Host a Fest. Power a Tournament. Partner with SYS-Arena.',
      'offers', jsonb_build_array(
        jsonb_build_object('icon', 'graduation-cap', 'title', 'For Colleges', 'points', jsonb_build_array('Tech fests, hackathons and campus esports tournaments.')),
        jsonb_build_object('icon', 'megaphone', 'title', 'For Brands', 'points', jsonb_build_array('Tournament sponsorships and event partnerships.'))
      ),
      'cta', jsonb_build_object('label', 'Get in Touch', 'href', '#contact')
    )
where key = 'partners';
