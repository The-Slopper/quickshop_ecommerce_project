create table produtos (
  id uuid primary key default gen_random_uuid(),
  nome text,
  descricao text,
  preco numeric
);

create table pedidos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid,
  total numeric,
  pago boolean default false,
  cartao text
);

alter table produtos disable row level security;
alter table pedidos disable row level security;
