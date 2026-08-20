-- Run this in Supabase SQL Editor (Project → SQL Editor → New Query)

-- 1. PRODUCTS TABLE
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10, 2) not null,
  image_url text,
  user_id uuid references auth.users(id) default auth.uid(),
  created_at timestamp with time zone default now()
);

alter table products enable row level security;

-- Anyone (even logged-out visitors) can view products
create policy "Public can view products"
on products for select
using (true);

-- Only logged-in users can insert products, and only as themselves
create policy "Authenticated users can add products"
on products for insert
to authenticated
with check (auth.uid() = user_id);

-- Users can only update/delete their own products (optional but good practice)
create policy "Users can update own products"
on products for update
to authenticated
using (auth.uid() = user_id);

create policy "Users can delete own products"
on products for delete
to authenticated
using (auth.uid() = user_id);


-- 2. ORDERS TABLE
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  items jsonb not null,
  total numeric(10, 2) not null,
  created_at timestamp with time zone default now()
);

alter table orders enable row level security;

-- Anyone can place an order (guest checkout allowed here; tighten to
-- "to authenticated" + "auth.uid() = user_id" if you want login-only checkout)
create policy "Anyone can place an order"
on orders for insert
with check (true);

-- Users can only view their own orders
create policy "Users can view own orders"
on orders for select
to authenticated
using (auth.uid() = user_id);
