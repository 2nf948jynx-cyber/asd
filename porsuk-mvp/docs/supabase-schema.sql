create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  age int not null check (age >= 18),
  university text not null check (university in ('Anadolu', 'Osmangazi', 'ESTU')),
  photo_url text,
  bio text not null default '',
  status text,
  location_zone text not null default 'Adalar',
  created_at timestamptz not null default now()
);

create table if not exists swipes (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references profiles(id) on delete cascade,
  to_user uuid not null references profiles(id) on delete cascade,
  decision text not null check (decision in ('like', 'pass')),
  created_at timestamptz not null default now(),
  unique (from_user, to_user)
);

create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references profiles(id) on delete cascade,
  user_b uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_a, user_b)
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches(id) on delete cascade,
  sender_id uuid not null references profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references profiles(id) on delete cascade,
  tier text not null check (tier in ('free', 'premium', 'premium_plus')),
  revenuecat_customer_id text,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
