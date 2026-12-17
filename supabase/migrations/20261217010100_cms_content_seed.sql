-- Generated from src/lib/content/defaults*.ts by tests/content.test.ts (GEN_SEED=1). Do not edit by hand.
insert into public.cms_content (key, data) values
  ('site', $cms${
  "tagline": "Where technology meets competitive gaming",
  "description": "Tech and gaming events from Odisha: college tech fests, esports tournaments, hackathons, workshops, seminars, webinars and daily online games, plus websites, apps and content.",
  "seoTitle": "SYS-Arena | Tech, Gaming & Events in Odisha",
  "phoneDisplay": "077510 61743",
  "phoneHref": "tel:+917751061743",
  "whatsappHref": "https://wa.me/917751061743",
  "email": "",
  "instagramUrl": "",
  "eventsUrl": "https://event.sys-arena.co.in",
  "myRegistrationsUrl": "https://event.sys-arena.co.in/me/registrations"
}$cms$::jsonb),
  ('layout', $cms${
  "sections": [
    {
      "id": "hero",
      "visible": true
    },
    {
      "id": "marquee",
      "visible": true
    },
    {
      "id": "services",
      "visible": true
    },
    {
      "id": "events",
      "visible": true
    },
    {
      "id": "games",
      "visible": true
    },
    {
      "id": "why",
      "visible": true
    },
    {
      "id": "partners",
      "visible": true
    },
    {
      "id": "about",
      "visible": true
    },
    {
      "id": "team",
      "visible": true
    },
    {
      "id": "cta",
      "visible": true
    },
    {
      "id": "contact",
      "visible": true
    }
  ]
}$cms$::jsonb),
  ('nav', $cms${
  "links": [
    {
      "href": "#events",
      "label": "Events"
    },
    {
      "href": "#services",
      "label": "Services"
    },
    {
      "href": "#about",
      "label": "About"
    },
    {
      "href": "#team",
      "label": "Team"
    },
    {
      "href": "#contact",
      "label": "Contact"
    }
  ],
  "cta": {
    "label": "Explore events",
    "href": "https://event.sys-arena.co.in"
  }
}$cms$::jsonb),
  ('hero', $cms${
  "badge": "Live · Registrations open",
  "title": "Where Technology Meets *Competitive Gaming*",
  "intro": "Tech fests, esports, hackathons, workshops, seminars, webinars and daily online games from Odisha, open to everyone.",
  "primary": {
    "label": "Explore events",
    "href": "https://event.sys-arena.co.in"
  },
  "secondary": {
    "label": "Work with us",
    "href": "#contact"
  },
  "facts": [
    {
      "icon": "clock",
      "text": "Daily games 6–10 PM IST"
    },
    {
      "icon": "wifi",
      "text": "Online & on-ground"
    },
    {
      "icon": "map-pin",
      "text": "Based in Odisha"
    }
  ],
  "chips": [
    "Tech fests",
    "Esports",
    "Hackathons",
    "Workshops",
    "Seminars",
    "Webinars",
    "Daily game events",
    "Web & apps",
    "Content"
  ]
}$cms$::jsonb),
  ('marquee', $cms${
  "items": [
    "Esports tournaments",
    "COD",
    "BGMI",
    "Free Fire",
    "Valorant",
    "College tech fests",
    "Hackathons",
    "Workshops",
    "Seminars",
    "Webinars",
    "Daily games 6–10 PM IST",
    "Websites & apps",
    "Photo, video & reels"
  ]
}$cms$::jsonb),
  ('services', $cms${
  "label": "What we do",
  "title": "Events on the ground, *work online*",
  "intro": "From the first planning call to the last live post, one team handles it.",
  "groups": [
    {
      "name": "Events",
      "items": [
        {
          "icon": "trophy",
          "title": "Esports tournaments",
          "text": "Brackets, rules, rooms and results for competitive gaming, online or on-ground.",
          "tag": "Open to everyone"
        },
        {
          "icon": "clock",
          "title": "Daily online games",
          "text": "COD, BGMI, Free Fire and Valorant matches every day from 6 PM to 10 PM IST.",
          "tag": ""
        },
        {
          "icon": "graduation-cap",
          "title": "College tech fests",
          "text": "Planning, stage and decoration, anchors and live coverage, handled end to end.",
          "tag": ""
        },
        {
          "icon": "code",
          "title": "Hackathons",
          "text": "Problem statements, judging and on-the-day coordination so teams can build something real.",
          "tag": ""
        },
        {
          "icon": "wrench",
          "title": "Workshops",
          "text": "Hands-on sessions where students learn by building, on campus or online.",
          "tag": ""
        },
        {
          "icon": "presentation",
          "title": "Seminars",
          "text": "Talks and panels on tech, careers and gaming, organised for colleges and communities.",
          "tag": ""
        },
        {
          "icon": "monitor-play",
          "title": "Webinars",
          "text": "Live online sessions anyone can join from anywhere, with Q&A at the end.",
          "tag": ""
        },
        {
          "icon": "party-popper",
          "title": "Planning & decoration",
          "text": "Themes, stage design and on-the-day coordination that make an event feel like an arena.",
          "tag": ""
        },
        {
          "icon": "radio",
          "title": "Live coverage & hosting",
          "text": "Anchors on stage and creators behind the camera, covering every moment as it happens.",
          "tag": ""
        }
      ]
    },
    {
      "name": "Digital work",
      "items": [
        {
          "icon": "laptop",
          "title": "Websites",
          "text": "Fast, modern sites for colleges, events and businesses, designed and built by our developers.",
          "tag": ""
        },
        {
          "icon": "smartphone",
          "title": "Apps",
          "text": "Web and mobile apps, from registration portals to custom tools for your team.",
          "tag": ""
        },
        {
          "icon": "camera",
          "title": "Photo, video & social content",
          "text": "Shoots, edits, reels and social media content that get your brand or event noticed.",
          "tag": ""
        }
      ]
    }
  ]
}$cms$::jsonb),
  ('events', $cms${
  "label": "Upcoming events",
  "title": "Find your next *match*",
  "intro": "Pick an event, build your team and register on our event site.",
  "empty": "No open events right now. Daily games for tomorrow are posted by 10:30 PM on the event site.",
  "stepsTitle": "Every event lives on our *event site*",
  "stepsIntro": "Browse what's coming up, build your team and register at event.sys-arena.co.in.",
  "stepsPrimary": {
    "label": "See upcoming events",
    "href": "https://event.sys-arena.co.in"
  },
  "stepsSecondary": {
    "label": "My registrations",
    "href": "https://event.sys-arena.co.in/me/registrations"
  },
  "steps": [
    {
      "title": "Pick an event",
      "text": "Esports tournaments, tech workshops and talks, online and on-ground."
    },
    {
      "title": "Build your team",
      "text": "Play solo or bring your squad."
    },
    {
      "title": "Register and compete",
      "text": "Sign up in seconds and track your registrations in one place."
    }
  ]
}$cms$::jsonb),
  ('games', $cms${
  "label": "Games we run",
  "title": "Every evening, *6 PM to 10 PM IST*",
  "intro": "Solo or with your squad. Tomorrow's matches are posted by 10:30 PM.",
  "items": [
    {
      "name": "COD",
      "full": "Call of Duty: Mobile",
      "badge": "Daily",
      "accent": "violet"
    },
    {
      "name": "BGMI",
      "full": "Battlegrounds Mobile India",
      "badge": "Daily",
      "accent": "cyan"
    },
    {
      "name": "Free Fire",
      "full": "Free Fire",
      "badge": "Daily",
      "accent": "fuchsia"
    },
    {
      "name": "Valorant",
      "full": "Valorant",
      "badge": "Daily",
      "accent": "indigo"
    }
  ]
}$cms$::jsonb),
  ('why', $cms${
  "label": "Why SYS-Arena",
  "title": "One team for the *whole arena*",
  "intro": "We're developers, creators and anchors, so the people who plan your event are the same people who build, film and host it.",
  "items": [
    {
      "title": "End to end",
      "text": "Planning, decoration, hosting and live coverage, handled by one team."
    },
    {
      "title": "Tech-first",
      "text": "Our own event site handles listings, teams and registration, so signing up takes seconds."
    },
    {
      "title": "Online and on-ground",
      "text": "From daily online matches to full campus fests, at whatever scale you need."
    },
    {
      "title": "Rooted in Odisha",
      "text": "A local team that knows the colleges, players and communities here."
    }
  ]
}$cms$::jsonb),
  ('partners', $cms${
  "label": "For colleges and brands",
  "title": "Host a fest or *sponsor a tournament*",
  "offers": [
    {
      "icon": "graduation-cap",
      "title": "For colleges",
      "points": [
        "Host your annual tech fest with us",
        "Run a hackathon or esports tournament on campus",
        "Organise workshops, seminars and webinars for students",
        "Stage, decoration, anchors and live coverage sorted"
      ]
    },
    {
      "icon": "megaphone",
      "title": "For brands",
      "points": [
        "Sponsor a tournament and reach young players",
        "Partner on a college fest or hackathon",
        "Get photos, reels and social content from the event"
      ]
    }
  ],
  "cta": {
    "label": "Get in touch",
    "href": "#contact"
  }
}$cms$::jsonb),
  ('about', $cms${
  "label": "About",
  "title": "Who *we are*",
  "body": "SYS-Arena is a team of developers, creators and anchors based in Odisha. The people who plan your event are the same people who build its website, film it and host it on stage, so nothing gets lost between teams. We started in 2026 to give players and colleges in Odisha well-run tournaments, fests, hackathons, workshops, seminars and webinars.",
  "pillars": [
    {
      "icon": "code",
      "title": "Developers",
      "text": "Build the event site, websites and apps."
    },
    {
      "icon": "clapperboard",
      "title": "Creators",
      "text": "Shoot, edit and post photos, videos and reels."
    },
    {
      "icon": "mic",
      "title": "Anchors",
      "text": "Host the stage, the stream and the voice-overs."
    }
  ],
  "imageAlt": "SYS-Arena logo: where technology meets competitive gaming, since 2026",
  "founded": "2026"
}$cms$::jsonb),
  ('team', $cms${
  "label": "Our Team",
  "title": "The people behind *the arena*",
  "intro": "{count} developers, creators, editors and anchors who plan, build, film and host every SYS-Arena event.",
  "groups": [
    {
      "name": "Founders",
      "blurb": "Build the platform and lead the organisation",
      "featured": true
    },
    {
      "name": "Tech",
      "blurb": "Test, fix and build new features",
      "featured": false
    },
    {
      "name": "Media",
      "blurb": "Photos, videos, reels and promotion",
      "featured": false
    },
    {
      "name": "Editor",
      "blurb": "Logos, posters and video edits",
      "featured": false
    },
    {
      "name": "Anchors",
      "blurb": "On stage, on stream and on voice-over",
      "featured": false
    }
  ],
  "members": [
    {
      "name": "Abhijit Dehury",
      "role": "Founder & CEO",
      "group": "Founders",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Abhijit Sahoo",
      "role": "Co-founder & COO",
      "group": "Founders",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Abhishek Das",
      "role": "Co-founder & CFO",
      "group": "Founders",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Shreya Samanta",
      "role": "Developer",
      "group": "Tech",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Shubham Choudhury",
      "role": "Developer",
      "group": "Tech",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Divyakant Pradhan",
      "role": "QA Tester",
      "group": "Tech",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Nikita Maharana",
      "role": "QA Tester",
      "group": "Tech",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Pratikhya Sahoo",
      "role": "QA Tester",
      "group": "Tech",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Shreya Prakash",
      "role": "Content Creator & Social Media",
      "group": "Media",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Subhaprakash Das",
      "role": "Content Creator",
      "group": "Media",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Shantanu Das",
      "role": "Content Creator",
      "group": "Media",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Priyanshu Rath",
      "role": "Designer & Video Editor",
      "group": "Editor",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Kshitiz Kumar",
      "role": "Anchor & Voice Artist",
      "group": "Anchors",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Priya Mohapatra",
      "role": "Anchor & Voice Artist",
      "group": "Anchors",
      "photo": "",
      "link": "",
      "visible": true
    },
    {
      "name": "Jayashree Manna",
      "role": "Anchor & Voice Artist",
      "group": "Anchors",
      "photo": "",
      "link": "",
      "visible": true
    }
  ]
}$cms$::jsonb),
  ('cta', $cms${
  "title": "Ready to *enter the arena?*",
  "intro": "See what's on this week and register your squad in minutes.",
  "primary": {
    "label": "Explore events",
    "href": "https://event.sys-arena.co.in"
  },
  "secondary": {
    "label": "Talk to us",
    "href": "#contact"
  }
}$cms$::jsonb),
  ('contact', $cms${
  "label": "Contact",
  "title": "Talk to the *SYS-Arena* team",
  "intro": "Planning a fest, a tournament or a project? Tell us about it and we'll get back to you.",
  "note": "Based in Odisha · Events across the state and online"
}$cms$::jsonb),
  ('footer', $cms${
  "blurb": "Where technology meets competitive gaming. Tech fests, esports, hackathons, workshops and webinars from Odisha.",
  "columns": [
    {
      "title": "Explore",
      "links": [
        {
          "label": "Event site",
          "href": "https://event.sys-arena.co.in"
        },
        {
          "label": "My registrations",
          "href": "https://event.sys-arena.co.in/me/registrations"
        },
        {
          "label": "What we do",
          "href": "#services"
        },
        {
          "label": "Upcoming events",
          "href": "#events"
        }
      ]
    },
    {
      "title": "Company",
      "links": [
        {
          "label": "Why us",
          "href": "#why"
        },
        {
          "label": "About",
          "href": "#about"
        },
        {
          "label": "Our team",
          "href": "#team"
        },
        {
          "label": "Contact",
          "href": "#contact"
        }
      ]
    }
  ],
  "copyright": "© 2026 SYS-Arena",
  "location": "Odisha, India"
}$cms$::jsonb)
on conflict (key) do nothing;
