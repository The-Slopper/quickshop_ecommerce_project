create table products (
  id uuid primary key default gen_random_uuid(),
  name text,
  description text,
  price numeric
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  total numeric,
  pago boolean default false,
  cartao text
);

alter table products disable row level security;
alter table orders disable row level security;
