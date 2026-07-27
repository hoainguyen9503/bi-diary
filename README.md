# Bi Diary

Modern editorial storefront for stationery, handmade cards, notebooks, notes,
lookbooks, and SEO journal content.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth, and Storage
- Vercel

## Local development

Requirements:

- Node.js 22
- npm

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The current storefront uses representative catalogue data while the Supabase
project is being provisioned. Missing Supabase environment variables do not
prevent the storefront from rendering.

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_`
or import it into a Client Component.

## Database

The initial schema is stored in `supabase/migrations/0001_phase_one.sql`. Apply
it through the Supabase CLI or SQL editor. All tables exposed through the Data
API must retain Row Level Security.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Vercel deployment

1. Import `hoainguyen9503/bi-diary` into Vercel.
2. Keep the detected framework as Next.js.
3. Keep the build command as `npm run build`.
4. Add Supabase environment variables for Preview and Production.
5. Deploy and later add the production URL to Supabase's redirect allowlist.
