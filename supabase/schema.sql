-- Supabase Schema & Row Level Security (RLS) for Shree Sai Tourism
-- Run this in your Supabase SQL Editor when connecting a Supabase project.

create extension if not exists "pgcrypto";

-- 1. Vehicles Table
create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  sort_order int default 0,
  name text not null,
  name_ta text,
  category_en text not null,
  category_ta text,
  seating_en text not null,
  seating_ta text,
  ac_status_en text not null,
  ac_status_ta text,
  ac_confirmed boolean default false,
  image_url text not null,
  gallery_urls text[] default '{}',
  description_en text not null,
  description_ta text,
  highlights_en text[] default '{}',
  highlights_ta text[] default '{}',
  created_at timestamptz default now()
);

-- 2. Tour Packages Table
create table if not exists public.tour_packages (
  id uuid primary key default gen_random_uuid(),
  sort_order int default 0,
  category text default 'tamilnadu-temples',
  destination_en text not null,
  destination_ta text,
  region_en text,
  region_ta text,
  days int not null default 1,
  nights int not null default 0,
  starting_price_en text,
  starting_price_ta text,
  image_url text not null,
  description_en text not null,
  description_ta text,
  highlights_en text[] default '{}',
  highlights_ta text[] default '{}',
  created_at timestamptz default now()
);

-- 3. Photo Gallery Table
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('vehicles', 'destinations', 'trips', 'memories')),
  title_en text not null,
  title_ta text,
  image_url text not null,
  created_at timestamptz default now()
);

-- 4. Video Gallery Table
create table if not exists public.gallery_videos (
  id uuid primary key default gen_random_uuid(),
  video_type text not null default 'youtube' check (video_type in ('youtube', 'video')),
  title_en text not null,
  title_ta text,
  description_en text,
  description_ta text,
  thumbnail_url text,
  video_url text not null,
  created_at timestamptz default now()
);

-- 5. Special Offers Table
create table if not exists public.special_offers (
  id uuid primary key default gen_random_uuid(),
  badge_en text default 'Special Offer',
  badge_ta text,
  title_en text not null,
  title_ta text,
  description_en text not null,
  description_ta text,
  validity_en text,
  validity_ta text,
  image_url text,
  created_at timestamptz default now()
);

-- 6. Customer Enquiries Table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  mobile_number text not null,
  pickup_location text not null,
  destination text not null,
  travel_date date not null,
  return_date date,
  passengers int not null default 1,
  preferred_vehicle text,
  requirements text,
  status text not null default 'pending',
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.vehicles enable row level security;
alter table public.tour_packages enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.gallery_videos enable row level security;
alter table public.special_offers enable row level security;
alter table public.enquiries enable row level security;

-- Public Read Access for Catalog Tables
create policy "Public read vehicles" on public.vehicles for select using (true);
create policy "Public read packages" on public.tour_packages for select using (true);
create policy "Public read gallery_photos" on public.gallery_photos for select using (true);
create policy "Public read gallery_videos" on public.gallery_videos for select using (true);
create policy "Public read special_offers" on public.special_offers for select using (true);

-- Public Insert Access for Enquiries (customers can submit enquiries without logging in)
create policy "Public submit enquiries" on public.enquiries for insert with check (true);

-- Admin Full Access (authenticated admin accounts only)
create policy "Admin manage vehicles" on public.vehicles for all using (auth.role() = 'authenticated');
create policy "Admin manage packages" on public.tour_packages for all using (auth.role() = 'authenticated');
create policy "Admin manage gallery_photos" on public.gallery_photos for all using (auth.role() = 'authenticated');
create policy "Admin manage gallery_videos" on public.gallery_videos for all using (auth.role() = 'authenticated');
create policy "Admin manage special_offers" on public.special_offers for all using (auth.role() = 'authenticated');
create policy "Admin read and update enquiries" on public.enquiries for select using (auth.role() = 'authenticated');
create policy "Admin update enquiries" on public.enquiries for update using (auth.role() = 'authenticated');
create policy "Admin delete enquiries" on public.enquiries for delete using (auth.role() = 'authenticated');
