-- Client testimonials shown live on the portfolio.
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  role text check (role is null or char_length(role) <= 80),
  content text not null check (char_length(btrim(content)) between 10 and 500),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

-- Anyone can read approved testimonials.
create policy "Public can read approved testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (approved = true);

-- Anyone can submit one (always created as approved; hide spam by setting approved = false).
create policy "Public can submit testimonials"
  on public.testimonials for insert
  to anon, authenticated
  with check (approved = true);

-- Stream new rows to connected browsers in real time.
alter publication supabase_realtime add table public.testimonials;
