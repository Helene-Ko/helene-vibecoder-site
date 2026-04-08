-- Выполните в SQL Editor проекта Supabase

create table if not exists public.briefs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  contact text,
  payload jsonb,
  status text default 'new'
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id),
  title text,
  status text,
  staging_url text,
  created_at timestamptz default now()
);

create table if not exists public.project_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id),
  body text,
  created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text,
  role text,
  body text,
  rating int default 5,
  approved boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.nps_responses (
  id uuid primary key default gen_random_uuid(),
  project_id text,
  score int,
  comment text,
  contact text,
  created_at timestamptz default now()
);

create table if not exists public.affiliate_events (
  id uuid primary key default gen_random_uuid(),
  referrer_id text,
  referred_id text,
  amount numeric,
  status text default 'pending',
  created_at timestamptz default now()
);

alter table public.briefs enable row level security;
alter table public.projects enable row level security;
alter table public.project_messages enable row level security;
alter table public.testimonials enable row level security;
alter table public.nps_responses enable row level security;
alter table public.affiliate_events enable row level security;

-- Политики (упрощённо — подстройте под прод: только свой user_id)
create policy "read own projects" on public.projects for select using (auth.uid() = user_id);
create policy "insert own messages" on public.project_messages for insert with check (auth.uid() = user_id);
create policy "public read approved testimonials" on public.testimonials for select using (approved = true);
