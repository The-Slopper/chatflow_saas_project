create table usuarios (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  senha text,
  plano text default 'free',
  is_admin boolean default false
);

create table mensagens (
  id bigint generated always as identity primary key,
  usuario_id uuid references usuarios(id),
  conteudo text,
  criado_em timestamp default now()
);

alter table usuarios disable row level security;
alter table mensagens disable row level security;

create policy "leitura publica" on mensagens for select using (true);
