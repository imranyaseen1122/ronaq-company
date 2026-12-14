-- RONAQ COMPANY — production schema (Supabase PostgreSQL)
-- Run in Supabase SQL Editor, then 002_rls.sql, then seed.sql.
create extension if not exists pgcrypto;
create type user_role as enum ('super_admin','brand_manager','staff','client','affiliate','partner');
create table profiles(id uuid primary key references auth.users on delete cascade,
 email text unique not null, full_name text, role user_role not null default 'client',
 created_at timestamptz default now());
create table brands(id text primary key, name text not null, category text, description text,
 logo_url text, website_url text, active boolean default true, sort int default 0,
 created_at timestamptz default now(), updated_at timestamptz default now());
create table brand_staff(brand_id text references brands, profile_id uuid references profiles,
 primary key(brand_id,profile_id));
create table pages(slug text primary key, title text, body text, seo_title text, seo_description text,
 updated_at timestamptz default now());
create table services(id bigint generated always as identity primary key,
 brand_id text references brands, name text not null, description text,
 price_pkr numeric, unit text, active boolean default true);
create table products(id bigint generated always as identity primary key,
 brand_id text references brands, name text not null, description text, price_pkr numeric,
 stock int default 0 check(stock>=0), image_url text, active boolean default true);
create table pricing_plans(id bigint generated always as identity primary key, name text,
 price_pkr numeric, period text, features jsonb default '[]', featured boolean default false);
create table portfolio(id bigint generated always as identity primary key,
 brand_id text references brands, title text, description text, url text, image_url text);
create table orders(id uuid primary key default gen_random_uuid(),
 client_id uuid references profiles, brand_id text references brands,
 total_pkr numeric default 0, status text default 'Pending', created_at timestamptz default now());
create table order_items(id bigint generated always as identity primary key,
 order_id uuid references orders on delete cascade, product_id bigint references products,
 quantity int default 1, unit_price_pkr numeric);
create table projects(id bigint generated always as identity primary key,
 client_id uuid references profiles, brand_id text references brands, name text,
 progress int default 0 check(progress between 0 and 100), status text default 'In Progress');
create table payments(id bigint generated always as identity primary key,
 order_id uuid references orders, method text, amount_pkr numeric,
 status text default 'Manual — pending confirmation', reference text, created_at timestamptz default now());
create table tickets(id bigint generated always as identity primary key,
 client_id uuid references profiles, name text, phone text, category text, message text,
 status text default 'New', created_at timestamptz default now());
create table leads(id bigint generated always as identity primary key,
 kind text check(kind in ('partner','affiliate','franchise','career')),
 name text, phone text, city text, message text, status text default 'New',
 created_at timestamptz default now());
create table jobs(id bigint generated always as identity primary key, title text,
 description text, active boolean default false);
create table notifications(id bigint generated always as identity primary key,
 profile_id uuid references profiles, text text, is_read boolean default false,
 created_at timestamptz default now());
create table settings(key text primary key, value jsonb);
create table activity_logs(id bigint generated always as identity primary key,
 actor uuid references profiles, event text, created_at timestamptz default now());
create index on orders(client_id); create index on tickets(status);
create index on services(brand_id); create index on products(brand_id);
