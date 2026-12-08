-- CLAIREZWORLD DATABASE SETUP
-- Run this entire script in Supabase Dashboard > SQL Editor.
-- Then create a PUBLIC storage bucket named: product-images
-- Do not expose your service_role key in frontend code.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Dresses','Blazers & Suits','Trousers','Skirts','Shirts & Blouses','Two-Piece Sets')),
  price numeric(12,2) not null check (price >= 0),
  description text not null default '',
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "Anyone can view active products" on public.products;
create policy "Anyone can view active products"
on public.products for select
using (is_active = true or auth.jwt() ->> 'email' = any (array['YOUR_ADMIN_EMAIL@example.com']));

drop policy if exists "Admin can insert products" on public.products;
create policy "Admin can insert products"
on public.products for insert to authenticated
with check (auth.jwt() ->> 'email' = any (array['YOUR_ADMIN_EMAIL@example.com']));

drop policy if exists "Admin can update products" on public.products;
create policy "Admin can update products"
on public.products for update to authenticated
using (auth.jwt() ->> 'email' = any (array['YOUR_ADMIN_EMAIL@example.com']))
with check (auth.jwt() ->> 'email' = any (array['YOUR_ADMIN_EMAIL@example.com']));

drop policy if exists "Admin can delete products" on public.products;
create policy "Admin can delete products"
on public.products for delete to authenticated
using (auth.jwt() ->> 'email' = any (array['YOUR_ADMIN_EMAIL@example.com']));

-- Storage: create a bucket called product-images and set it to PUBLIC.
-- These policies allow the chosen admin email to upload, update and delete files.
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
on storage.objects for select
using (bucket_id = 'product-images');

drop policy if exists "Admin can upload product images" on storage.objects;
create policy "Admin can upload product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images' and auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL@example.com');

drop policy if exists "Admin can update product images" on storage.objects;
create policy "Admin can update product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images' and auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL@example.com');

drop policy if exists "Admin can delete product images" on storage.objects;
create policy "Admin can delete product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images' and auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL@example.com');
