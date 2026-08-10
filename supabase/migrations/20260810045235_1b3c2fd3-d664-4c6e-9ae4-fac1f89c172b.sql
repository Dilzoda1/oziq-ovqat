-- roles
create type public.app_role as enum ('admin','courier','customer');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid() or public.has_role(auth.uid(),'admin'));
create policy "own profile insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "own roles read" on public.user_roles for select to authenticated using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));

-- auto profile + default role
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'phone')
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'customer') on conflict do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null default lpad((floor(random()*9000)+1000)::int::text, 4, '0'),
  user_id uuid references auth.users(id) on delete set null,
  courier_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  phone text not null,
  address text not null,
  landmark text,
  delivery_time text,
  payment text not null default 'cash',
  delivery_type text not null default 'standard',
  subtotal integer not null default 0,
  delivery_fee integer not null default 0,
  discount integer not null default 0,
  total integer not null default 0,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;

create policy "customer reads own orders" on public.orders for select to authenticated
using (user_id = auth.uid() or public.has_role(auth.uid(),'admin')
  or (public.has_role(auth.uid(),'courier') and (courier_id = auth.uid() or (courier_id is null and status in ('ready','preparing')))));
create policy "customer creates own orders" on public.orders for insert to authenticated with check (user_id = auth.uid());
create policy "admin updates orders" on public.orders for update to authenticated
using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "courier updates assigned orders" on public.orders for update to authenticated
using (public.has_role(auth.uid(),'courier') and (courier_id = auth.uid() or courier_id is null))
with check (public.has_role(auth.uid(),'courier') and courier_id = auth.uid());
create policy "customer cancels new order" on public.orders for update to authenticated
using (user_id = auth.uid() and status = 'new') with check (user_id = auth.uid());

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  name text not null,
  emoji text,
  price integer not null,
  qty integer not null
);
grant select, insert on public.order_items to authenticated;
grant all on public.order_items to service_role;
alter table public.order_items enable row level security;

create policy "read items of visible orders" on public.order_items for select to authenticated
using (exists (select 1 from public.orders o where o.id = order_id and (
  o.user_id = auth.uid() or public.has_role(auth.uid(),'admin')
  or (public.has_role(auth.uid(),'courier') and (o.courier_id = auth.uid() or o.courier_id is null)))));
create policy "insert items into own order" on public.order_items for insert to authenticated
with check (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create policy "own notifications" on public.notifications for select to authenticated using (user_id = auth.uid());
create policy "own notifications update" on public.notifications for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;
create trigger orders_touch before update on public.orders for each row execute function public.touch_updated_at();

create or replace function public.notify_order_status() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status is distinct from old.status and new.user_id is not null then
    insert into public.notifications (user_id, title, body)
    values (new.user_id, 'Buyurtma #' || new.code, 'Holat: ' || new.status);
  end if;
  return new;
end; $$;
create trigger orders_notify after update on public.orders for each row execute function public.notify_order_status();