-- Hostel Mess Board: run this in Supabase SQL Editor.
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  service_date date not null,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'snacks', 'dinner')),
  dish_name text not null check (char_length(dish_name) between 2 and 120),
  description text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (service_date, meal_type, dish_name)
);

create table if not exists public.meal_ratings (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid references public.menu_items(id) on delete set null,
  service_date date not null,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'snacks', 'dinner')),
  dish_name text not null check (char_length(dish_name) between 2 and 120),
  rating integer not null check (rating between 1 and 5),
  comment text check (comment is null or char_length(comment) <= 500),
  created_at timestamptz not null default now()
);

create table if not exists public.waste_reports (
  id uuid primary key default gen_random_uuid(),
  service_date date not null,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'snacks', 'dinner')),
  dish_name text,
  amount text not null check (char_length(amount) between 1 and 80),
  comment text check (comment is null or char_length(comment) <= 500),
  created_at timestamptz not null default now()
);

create index if not exists menu_items_service_date_idx on public.menu_items(service_date);
create index if not exists meal_ratings_dish_idx on public.meal_ratings(dish_name);
create index if not exists waste_reports_date_idx on public.waste_reports(service_date);

alter table public.menu_items enable row level security;
alter table public.meal_ratings enable row level security;
alter table public.waste_reports enable row level security;

drop policy if exists "published menu is readable" on public.menu_items;
create policy "published menu is readable" on public.menu_items for select using (is_published = true);

drop policy if exists "visitors can submit ratings" on public.meal_ratings;
create policy "visitors can submit ratings" on public.meal_ratings for insert with check (rating between 1 and 5);
drop policy if exists "ratings are readable" on public.meal_ratings;
create policy "ratings are readable" on public.meal_ratings for select using (true);

drop policy if exists "visitors can submit waste reports" on public.waste_reports;
create policy "visitors can submit waste reports" on public.waste_reports for insert with check (char_length(amount) between 1 and 80);
