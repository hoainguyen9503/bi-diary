alter table public.categories
  add column description text,
  add column sort_order integer not null default 0,
  add column is_active boolean not null default true;

alter table public.products
  add column sku text unique,
  add column compare_at_price integer check (compare_at_price is null or compare_at_price >= price),
  add column stock_quantity integer not null default 0 check (stock_quantity >= 0),
  add column is_new boolean not null default false,
  add column is_featured boolean not null default false,
  add column is_best_seller boolean not null default false,
  add column tone text not null default 'cream',
  add column mark text;

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  cover_path text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.product_collections (
  product_id uuid not null references public.products(id) on delete cascade,
  collection_id uuid not null references public.collections(id) on delete cascade,
  sort_order integer not null default 0,
  primary key (product_id, collection_id)
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  name text not null,
  sku text not null unique,
  price integer check (price is null or price >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  attributes jsonb not null default '{}',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index categories_active_sort_idx on public.categories(is_active, sort_order);
create index products_category_status_idx on public.products(category_id, status, published_at desc);
create index products_merchandising_idx
  on public.products(status, is_featured, is_best_seller, is_new, published_at desc);
create index product_images_product_sort_idx on public.product_images(product_id, sort_order);
create index collections_active_sort_idx on public.collections(is_active, sort_order);
create index product_collections_collection_sort_idx
  on public.product_collections(collection_id, sort_order);
create index product_variants_product_sort_idx
  on public.product_variants(product_id, is_active, sort_order);

alter table public.collections enable row level security;
alter table public.product_collections enable row level security;
alter table public.product_variants enable row level security;

alter policy "public reads categories"
  on public.categories
  using (is_active);

create policy "public reads active collections"
  on public.collections for select to anon, authenticated
  using (is_active);

create policy "public reads published product collections"
  on public.product_collections for select to anon, authenticated
  using (
    exists (
      select 1
      from public.products p
      where p.id = product_id and p.status = 'published'
    )
  );

create policy "public reads active published product variants"
  on public.product_variants for select to anon, authenticated
  using (
    is_active and exists (
      select 1
      from public.products p
      where p.id = product_id and p.status = 'published'
    )
  );

insert into public.categories (id, name, slug, description, sort_order)
values
  ('10000000-0000-0000-0000-000000000001', 'Giấy note', 'giay-note', 'Những tờ giấy nhỏ cho lời nhắn và ý tưởng bất chợt.', 10),
  ('10000000-0000-0000-0000-000000000002', 'Sổ tay', 'so-tay', 'Sổ tay cho kế hoạch, nhật ký và những ngày chậm rãi.', 20),
  ('10000000-0000-0000-0000-000000000003', 'Thiệp', 'thiep', 'Thiệp và lời chúc được gửi bằng cả sự chân thành.', 30),
  ('10000000-0000-0000-0000-000000000004', 'Quà tặng', 'qua-tang', 'Những bộ quà giấy nhỏ được gói thủ công.', 40),
  ('10000000-0000-0000-0000-000000000005', 'Phụ kiện', 'phu-kien', 'Bookmark, sticker và phụ kiện journaling.', 50)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  sort_order = excluded.sort_order;

insert into public.collections (id, name, slug, description, sort_order)
values
  ('20000000-0000-0000-0000-000000000001', 'A Quiet Morning', 'a-quiet-morning', 'Những món đồ dành cho một buổi sáng không vội.', 10),
  ('20000000-0000-0000-0000-000000000002', 'Letters & Wishes', 'letters-and-wishes', 'Thiệp và giấy viết thư cho người thương mến.', 20),
  ('20000000-0000-0000-0000-000000000003', 'Little Gifts', 'little-gifts', 'Những món quà nhỏ được chọn và gói bằng tay.', 30)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  sort_order = excluded.sort_order;

insert into public.products (
  id, name, slug, description, short_description, price, compare_at_price,
  sku, stock_quantity, status, category_id, is_new, is_featured,
  is_best_seller, tone, mark, published_at
)
values
  ('30000000-0000-0000-0000-000000000001', 'Morning Notes', 'morning-notes', 'Một tập giấy note êm mắt cho kế hoạch nhỏ và lời nhắn mỗi ngày.', 'Giấy note cho những ý tưởng đầu ngày.', 45000, null, 'BD-NOTE-001', 40, 'published', '10000000-0000-0000-0000-000000000001', true, true, true, 'butter', 'small things, softly kept', now()),
  ('30000000-0000-0000-0000-000000000002', 'A Quiet Day', 'a-quiet-day', 'Sổ tay bìa vải với giấy kem, phù hợp để viết nhật ký và lên kế hoạch.', 'Sổ tay bìa vải cho ngày thật chậm.', 135000, 150000, 'BD-BOOK-001', 18, 'published', '10000000-0000-0000-0000-000000000002', true, true, true, 'sage', 'notes & gentle plans', now()),
  ('30000000-0000-0000-0000-000000000003', 'Little Wishes', 'little-wishes', 'Thiệp handmade dành cho sinh nhật, lời cảm ơn và những dịp rất riêng.', 'Thiệp handmade cho người thương mến.', 55000, null, 'BD-CARD-001', 24, 'published', '10000000-0000-0000-0000-000000000003', true, true, false, 'clay', 'made for someone dear', now()),
  ('30000000-0000-0000-0000-000000000004', 'Garden Letters', 'garden-letters', 'Bộ postcard mang những khu vườn nhỏ vào góc làm việc và trang nhật ký.', 'Bộ postcard lấy cảm hứng từ khu vườn.', 79000, 89000, 'BD-CARD-002', 15, 'published', '10000000-0000-0000-0000-000000000003', false, false, true, 'rose', 'from here, with love', now()),
  ('30000000-0000-0000-0000-000000000005', 'Tiny Bloom', 'tiny-bloom', 'Bookmark giấy mỹ thuật với họa tiết hoa ép và dây cotton nhỏ.', 'Một khoảng nghỉ nhỏ giữa những trang sách.', 29000, null, 'BD-ACC-001', 50, 'published', '10000000-0000-0000-0000-000000000005', false, false, false, 'cream', 'a little pause between pages', now()),
  ('30000000-0000-0000-0000-000000000006', 'Daydream Kit', 'daydream-kit', 'Combo journaling gồm giấy note, sticker, postcard và bookmark đồng bộ.', 'Mọi thứ cho một buổi chiều thật dịu.', 189000, 215000, 'BD-GIFT-001', 12, 'published', '10000000-0000-0000-0000-000000000004', true, true, true, 'blue', 'everything for a quiet afternoon', now()),
  ('30000000-0000-0000-0000-000000000007', 'Soft Plans', 'soft-plans', 'Sổ kế hoạch tuần tối giản, đóng gáy thủ công và dùng giấy kem chống chói.', 'Một tuần mới, được viết thật nhẹ nhàng.', 98000, null, 'BD-BOOK-002', 22, 'published', '10000000-0000-0000-0000-000000000002', true, false, false, 'cream', 'plans with room to breathe', now()),
  ('30000000-0000-0000-0000-000000000008', 'Dear You', 'dear-you', 'Bộ giấy viết thư và bao thư đồng bộ cho những điều khó nói thành lời.', 'Giấy viết thư cho một lời nhắn thật riêng.', 69000, null, 'BD-CARD-003', 30, 'published', '10000000-0000-0000-0000-000000000003', false, true, false, 'rose', 'some words are worth keeping', now()),
  ('30000000-0000-0000-0000-000000000009', 'Small Reminder', 'small-reminder', 'Giấy note vuông với bốn mẫu màu dịu, phù hợp để học tập và làm việc.', 'Bốn mẫu note cho những điều cần nhớ.', 39000, 45000, 'BD-NOTE-002', 35, 'published', '10000000-0000-0000-0000-000000000001', false, false, true, 'sage', 'keep this close', now()),
  ('30000000-0000-0000-0000-000000000010', 'A Little Thank You', 'a-little-thank-you', 'Set thiệp cảm ơn mini kèm bao thư giấy kraft.', 'Một lời cảm ơn nhỏ được viết bằng tay.', 49000, null, 'BD-CARD-004', 0, 'published', '10000000-0000-0000-0000-000000000003', false, false, false, 'clay', 'thank you, always', now()),
  ('30000000-0000-0000-0000-000000000011', 'Sunday Pages', 'sunday-pages', 'Sổ dán ảnh giấy mỹ thuật dành cho scrapbook và ký ức cuối tuần.', 'Sổ scrapbook cho những ngày muốn giữ lại.', 149000, 165000, 'BD-BOOK-003', 10, 'published', '10000000-0000-0000-0000-000000000002', false, true, false, 'butter', 'a place for slow memories', now()),
  ('30000000-0000-0000-0000-000000000012', 'Warmly Wrapped', 'warmly-wrapped', 'Combo quà gồm sổ tay, thiệp và bookmark, được gói bằng giấy thân thiện môi trường.', 'Một hộp quà nhỏ đã sẵn sàng để trao.', 249000, 279000, 'BD-GIFT-002', 8, 'published', '10000000-0000-0000-0000-000000000004', false, true, true, 'sage', 'chosen slowly, given warmly', now())
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  short_description = excluded.short_description,
  price = excluded.price,
  compare_at_price = excluded.compare_at_price,
  sku = excluded.sku,
  stock_quantity = excluded.stock_quantity,
  status = excluded.status,
  category_id = excluded.category_id,
  is_new = excluded.is_new,
  is_featured = excluded.is_featured,
  is_best_seller = excluded.is_best_seller,
  tone = excluded.tone,
  mark = excluded.mark,
  published_at = excluded.published_at;

insert into public.product_collections (product_id, collection_id, sort_order)
values
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 10),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', 20),
  ('30000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000001', 30),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002', 10),
  ('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000002', 20),
  ('30000000-0000-0000-0000-000000000008', '20000000-0000-0000-0000-000000000002', 30),
  ('30000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000003', 10),
  ('30000000-0000-0000-0000-000000000012', '20000000-0000-0000-0000-000000000003', 20)
on conflict (product_id, collection_id) do update set sort_order = excluded.sort_order;

insert into public.product_variants (
  id, product_id, name, sku, price, stock_quantity, attributes, sort_order
)
values
  ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 'Bìa Sage', 'BD-BOOK-001-SAGE', null, 10, '{"color":"sage"}', 10),
  ('40000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Bìa Linen', 'BD-BOOK-001-LINEN', null, 8, '{"color":"linen"}', 20),
  ('40000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000003', 'Sinh nhật', 'BD-CARD-001-BIRTHDAY', null, 12, '{"occasion":"birthday"}', 10),
  ('40000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000003', 'Cảm ơn', 'BD-CARD-001-THANKS', null, 12, '{"occasion":"thank-you"}', 20)
on conflict (id) do update set
  name = excluded.name,
  sku = excluded.sku,
  price = excluded.price,
  stock_quantity = excluded.stock_quantity,
  attributes = excluded.attributes,
  sort_order = excluded.sort_order;
