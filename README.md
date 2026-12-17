# sys-arena.co.in landing page

Next.js App Router, TypeScript, Tailwind v4 (tokens in `tailwind.config.ts`), deployed on Vercel.
The event platform lives at event.sys-arena.co.in (the "System dd" repo) and shares the same Supabase project.

```bash
pnpm install
pnpm dev
pnpm lint && pnpm typecheck && pnpm test
```

Search for `TODO(` to find what still needs real content.

## Setup

1. **Keys:** copy `.env.example` to `.env.local` and fill in the three Supabase values
   (Supabase → Project Settings → API Keys). Add the same three in Vercel → Settings → Environment
   Variables. `SUPABASE_SERVICE_ROLE_KEY` is secret and server-only: never commit it.
2. **Database:** both sites share one Supabase project. The migrations in `supabase/migrations` are
   already applied; copy them into the platform repo (`System dd/supabase/migrations`) so its history matches.

## Content

Page text lives in the `cms_content` table (one row per section) and falls back to the built-in copy in
`src/lib/content/defaults*.ts` when a row is missing or invalid. Sections added later (such as the
FAQ and "What is SYS-Arena?") show from the built-in copy until a row is added for them; the
table's `key` check lists the allowed blocks, so a new block needs a migration that adds its key first.

## Dark and light mode

Colours are CSS variables in `src/app/globals.css` (dark by default, `data-theme="light"` for light).
`tests/theme-contrast.test.ts` checks every text colour meets WCAG AA in both modes.
