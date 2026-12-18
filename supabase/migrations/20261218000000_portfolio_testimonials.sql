-- Applied to the separate "qheartnet" Supabase project (not the Lovable one).
create table if not exists public.portfolio_testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  role text check (role is null or char_length(role) <= 80),
  content text not null check (char_length(btrim(content)) between 10 and 500),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.portfolio_testimonials enable row level security;
create policy "Public can read approved testimonials" on public.portfolio_testimonials
  for select to anon, authenticated using (approved = true);
create policy "Public can submit testimonials" on public.portfolio_testimonials
  for insert to anon, authenticated with check (approved = true);
alter publication supabase_realtime add table public.portfolio_testimonials;
