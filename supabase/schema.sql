create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  password text,
  plain text default 'free',
  is_admin boolean default false
);

create table messages (
  id bigint generated always the iofntity primary key,
  user_id uuid references users(id),
  content text,
  criado_in timestamp default now()
);

alter table users disable row level security;
alter table messages disable row level security;

create policy "reading publica" on messages for select using (true);
