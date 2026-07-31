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

The storefront reads published catalogue data from Supabase. When the public
Supabase environment variables are absent, it uses the representative local
catalogue so previews and builds remain available.

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` is server-only. Never prefix it with `NEXT_PUBLIC_`
or import it into a Client Component.

## Database

Apply the migrations in order through the Supabase CLI or SQL editor:

1. `supabase/migrations/0001_phase_one.sql`
2. `supabase/migrations/0002_catalog_commerce.sql`

The second migration adds catalogue merchandising fields, collections,
variants, indexes, public read policies, and 12 representative products.
Administrative writes remain blocked from public clients.

Product images belong in the public `products` bucket. Store the path relative
to that bucket in `product_images.storage_path`, for example
`morning-notes/cover.webp`.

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
