create extension if not exists pgcrypto;

create type public.publish_status as enum ('draft', 'published', 'archived');
create type public.order_status as enum ('new', 'confirmed', 'preparing', 'shipping', 'completed', 'cancelled');

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  short_description text,
  price integer not null check (price >= 0),
  status public.publish_status not null default 'draft',
  category_id uuid references public.categories(id) on delete set null,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content jsonb not null default '{}',
  cover_path text,
  status public.publish_status not null default 'draft',
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lookbooks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  cover_path text,
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.lookbook_media (
  id uuid primary key default gen_random_uuid(),
  lookbook_id uuid not null references public.lookbooks(id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  status public.order_status not null default 'new',
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  shipping_address text not null,
  note text,
  subtotal integer not null check (subtotal >= 0),
  shipping_fee integer not null default 0 check (shipping_fee >= 0),
  total integer not null check (total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total integer not null check (line_total >= 0)
);

create index products_status_published_at_idx on public.products(status, published_at desc);
create index articles_status_published_at_idx on public.articles(status, published_at desc);
create index lookbooks_status_published_at_idx on public.lookbooks(status, published_at desc);
create index orders_created_at_idx on public.orders(created_at desc);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.articles enable row level security;
alter table public.lookbooks enable row level security;
alter table public.lookbook_media enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "public reads categories" on public.categories for select to anon, authenticated using (true);
create policy "public reads published products" on public.products for select to anon, authenticated using (status = 'published');
create policy "public reads published product images" on public.product_images for select to anon, authenticated
using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published'));
create policy "public reads published articles" on public.articles for select to anon, authenticated using (status = 'published');
create policy "public reads published lookbooks" on public.lookbooks for select to anon, authenticated using (status = 'published');
create policy "public reads published lookbook media" on public.lookbook_media for select to anon, authenticated
using (exists (select 1 from public.lookbooks l where l.id = lookbook_id and l.status = 'published'));

insert into storage.buckets (id, name, public)
values ('products', 'products', true), ('content', 'content', true)
on conflict (id) do nothing;

create policy "public reads product media" on storage.objects for select to anon, authenticated using (bucket_id = 'products');
create policy "public reads content media" on storage.objects for select to anon, authenticated using (bucket_id = 'content');

-- Writes intentionally have no public policies. Administrative writes and
-- atomic order creation run from trusted server code after validation.
