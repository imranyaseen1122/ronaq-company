-- RONAQ COMPANY ecosystem tables: variants, cart, addresses, academy,
-- coupons, commissions, media, tasks, case studies. Run after 001+002.
alter type user_role add value if not exists 'brand_admin';
alter type user_role add value if not exists 'manager';
alter type user_role add value if not exists 'support_agent';
alter type user_role add value if not exists 'student';
create table product_variants(id bigint generated always as identity primary key,
 product_id bigint references products on delete cascade, name text, sku text,
 price_pkr numeric, stock int default 0);
create table categories(id bigint generated always as identity primary key,
 brand_id text references brands, name text, slug text unique);
create table addresses(id bigint generated always as identity primary key,
 profile_id uuid references profiles, label text, address text, city text, phone text);
create table cart_items(id bigint generated always as identity primary key,
 profile_id uuid references profiles, product_id bigint references products,
 variant_id bigint references product_variants, quantity int default 1);
create table courses(id bigint generated always as identity primary key,
 brand_id text references brands default 'academy', name text, description text,
 price_pkr numeric, active boolean default true);
create table lessons(id bigint generated always as identity primary key,
 course_id bigint references courses on delete cascade, title text, sort int default 0,
 content_url text);
create table enrollments(id bigint generated always as identity primary key,
 student_id uuid references profiles, course_id bigint references courses,
 progress int default 0 check(progress between 0 and 100),
 unique(student_id,course_id));
create table coupons(id bigint generated always as identity primary key,
 code text unique, discount_percent numeric, active boolean default true,
 expires_at timestamptz);
create table commissions(id bigint generated always as identity primary key,
 partner_id uuid references profiles, order_id uuid references orders,
 rate_percent numeric, amount_pkr numeric, status text default 'Pending');
create table media(id bigint generated always as identity primary key,
 storage_path text, file_name text, mime_type text, uploaded_by uuid references profiles,
 created_at timestamptz default now());
create table tasks(id bigint generated always as identity primary key,
 project_id bigint references projects, title text, assignee uuid references profiles,
 status text default 'Open', due_date date);
create table case_studies(id bigint generated always as identity primary key,
 brand_id text references brands, title text, challenge text, solution text,
 result text, url text);
-- RLS
alter table product_variants enable row level security;
alter table categories enable row level security;
alter table addresses enable row level security;
alter table cart_items enable row level security;
alter table courses enable row level security;
alter table lessons enable row level security;
alter table enrollments enable row level security;
alter table coupons enable row level security;
alter table commissions enable row level security;
alter table media enable row level security;
alter table tasks enable row level security;
alter table case_studies enable row level security;
create policy pub_read on product_variants for select using(true);
create policy pub_read on categories for select using(true);
create policy pub_read on courses for select using(active or is_admin());
create policy pub_read on case_studies for select using(true);
create policy own_addr on addresses for all using(profile_id=auth.uid() or is_admin());
create policy own_cart on cart_items for all using(profile_id=auth.uid() or is_admin());
create policy own_enroll on enrollments for select using(student_id=auth.uid() or is_admin());
create policy own_comm on commissions for select using(partner_id=auth.uid() or is_admin());
create policy admin_all on product_variants for all using(is_admin());
create policy admin_all on categories for all using(is_admin());
create policy admin_all on courses for all using(is_admin());
create policy admin_all on lessons for all using(is_admin());
create policy admin_all on enrollments for all using(is_admin());
create policy admin_all on coupons for all using(is_admin());
create policy admin_all on commissions for all using(is_admin());
create policy admin_all on media for all using(is_admin());
create policy admin_all on tasks for all using(is_admin());
create policy admin_all on case_studies for all using(is_admin());
