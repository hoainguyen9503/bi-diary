# Bi Diary — Phase 1 Plan

## Product direction

Bi Diary combines an SEO journal, a stationery catalogue, ordering, and editorial lookbooks. The primary journey is:

`Journal / Lookbook → Product → Cart → Checkout`

## Confirmed stack

- Next.js and TypeScript
- Tailwind CSS with a small custom design system
- Supabase PostgreSQL, Auth, and Storage
- Vercel deployment
- Supabase Auth for administrators only
- PostgreSQL full-text search
- Server Actions and Route Handlers for trusted mutations

## Visitor controls

Visitors can select only Light, Dark, or System theme. The preference is local to the device. Layout, typography, density, and brand colors remain controlled by Bi Diary.

## Responsive requirements

- Mobile-first implementation
- Mobile, tablet, laptop, and large desktop layouts
- Touch targets of at least 44px
- No hover-only functionality
- Responsive imagery and stable image aspect ratios
- Reduced-motion support
- Product grids adapt from one to four columns
- Mobile drawer navigation and single-column checkout

## Delivery milestones

1. Foundation: design system, responsive shell, themes, SEO metadata.
2. Catalogue: product/category/collection schema, listing, detail, filters, media.
3. Ordering: device-local cart, server-side validation, checkout, order tracking.
4. Journal: editor, publishing workflow, SEO, product links.
5. Lookbooks: responsive gallery, hotspots, shop-the-look.
6. Admin and release: content management, responsive previews, QA and analytics.

## Security principles

- RLS on every exposed Supabase table.
- Public users can read published content only.
- Prices are recalculated on the server during checkout.
- The Supabase service role key never reaches the browser.
- Public registration is disabled for the initial release.
