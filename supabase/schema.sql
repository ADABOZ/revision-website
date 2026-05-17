-- Optional: run in Supabase SQL Editor to persist progress server-side
-- Auth users are managed automatically by Supabase Auth

create table if not exists user_stats (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total_xp integer not null default 0,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_active_date date,
  questions_answered integer not null default 0,
  questions_correct integer not null default 0,
  subjects_started integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists topic_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id text not null,
  completed integer not null default 0,
  total integer not null default 0,
  accuracy integer not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

alter table user_stats enable row level security;
alter table topic_progress enable row level security;

create policy "Users manage own stats" on user_stats
  for all using (auth.uid() = user_id);

create policy "Users manage own progress" on topic_progress
  for all using (auth.uid() = user_id);
