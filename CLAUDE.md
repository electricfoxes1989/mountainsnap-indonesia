# MountainSnap Indonesia

Bilingual (English + Indonesian) duplicate of the original French MountainSnap site,
for the Mount Agung / Indonesia extension of the project. Anna Minnema is the
content editor.

## Stack

- Next.js 16 App Router + TypeScript, Tailwind, pnpm
- Sanity CMS, **project `7zd1a0f0`** ("MountainSnap Indonesia"), dataset `production`
  - ⚠️ The ORIGINAL MountainSnap is project `bol319qw` (repo `~/Projects/mountainsnap`). Never point this repo at it.
  - Managed under the clairehagen70@gmail.com Sanity login (not the This is Odyssey MCP account)
  - Write token (Editor role) lives in `.env.local` — never commit
- Embedded Studio at `/studio`

## i18n

- Two locales: `en` (default) + `id`. Routes are prefixed: `/en`, `/id`, `/en/station/[slug]`, …
- `/` and `/station/[slug]` 307-redirect to the `/en` versions (next.config.ts)
- UI strings: `src/lib/i18n.ts` dictionary (both languages, typed)
- Sanity content: localized fields are `{ en, id }` objects (`localeString` / `localeText`
  types in `src/sanity/schemas/locale.ts`). GROQ resolves with
  `coalesce(field[$lang], field.en)` — English is the fallback.
- Plain (untranslated) fields: brand/site name, station + place names, altitude,
  institution names, publication citations, partner names.
- Language switcher: `src/components/LangSwitcher.tsx` (EN | ID pill in header),
  swaps the first path segment.
- `scripts/migrate-bilingual.mjs` — the one-off migration that converted the imported
  French content to `{ en, id }` (kept for reference).

## Routing map

- `(site)/[lang]` — home (SSG, revalidate 60)
- `(site)/[lang]/station/[id]` — station detail + photo upload (SSG, revalidate 60)
- `(studio)/studio/[[...tool]]` — Sanity Studio (own root layout)
- Two root layouts (route groups) — html lang comes from `[lang]`.

## Upload flow

Photo upload is a server action (`actions.ts`) → Sanity asset + `photo` doc with
`status: "pending"`; Anna approves in Studio ("Awaiting approval" list). No Web3Forms
on this site.

## Deploy

- Vercel project `mountainsnap-indonesia` under the This is Odyssey team scope
  (`--scope team_ddfbsq1HGhxgitpb9vvwSEgG`)
- Set `NEXT_PUBLIC_SITE_URL` when a real domain lands (defaults to the vercel.app URL in `src/lib/seo.ts`)
- Pre-deploy: `pnpm exec tsc --noEmit` → `pnpm build` → commit → deploy
