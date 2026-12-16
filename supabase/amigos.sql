-- Mapetito · Amigos: pega todo esto en Supabase → SQL Editor → Run (una sola vez).
-- Se puede ejecutar más de una vez sin problema.

-- 1) Perfil visible: nombre y código para que te añadan (no se enseña el correo)
create table if not exists public.perfiles (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  nombre text not null default '',
  codigo text unique not null default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6)),
  updated_at timestamptz not null default now()
);

-- 2) Lo que ven tus amigos: un resumen de tus sitios (sin notas, tickets ni fotos)
create table if not exists public.perfil_publico (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  datos jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3) Solicitudes de amistad: «de» la envía, «para» la acepta
create table if not exists public.amistades (
  de uuid not null references auth.users on delete cascade,
  para uuid not null references auth.users on delete cascade,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aceptada')),
  creada timestamptz not null default now(),
  primary key (de, para),
  check (de <> para)
);

alter table public.perfiles enable row level security;
alter table public.perfil_publico enable row level security;
alter table public.amistades enable row level security;
grant select, insert, update on public.perfiles to authenticated;
grant select, insert, update on public.perfil_publico to authenticated;
grant select, insert, delete on public.amistades to authenticated;
-- de una solicitud solo se puede cambiar el estado (aceptarla), nunca quién la envía o la recibe
revoke update on public.amistades from authenticated;
grant update (estado) on public.amistades to authenticated;

create or replace function public.relacionados(a uuid, b uuid, solo_aceptada boolean) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.amistades
    where ((de = a and para = b) or (de = b and para = a)) and (not solo_aceptada or estado = 'aceptada'));
$$;
revoke all on function public.relacionados(uuid, uuid, boolean) from public, anon;
grant execute on function public.relacionados(uuid, uuid, boolean) to authenticated;

drop policy if exists "perfil: ver" on public.perfiles;
create policy "perfil: ver" on public.perfiles for select to authenticated
  using (user_id = auth.uid() or public.relacionados(auth.uid(), user_id, false));
drop policy if exists "perfil: el mio" on public.perfiles;
create policy "perfil: el mio" on public.perfiles for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "perfil: editar" on public.perfiles;
create policy "perfil: editar" on public.perfiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "publico: ver" on public.perfil_publico;
create policy "publico: ver" on public.perfil_publico for select to authenticated
  using (user_id = auth.uid() or public.relacionados(auth.uid(), user_id, true));
drop policy if exists "publico: el mio" on public.perfil_publico;
create policy "publico: el mio" on public.perfil_publico for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "publico: editar" on public.perfil_publico;
create policy "publico: editar" on public.perfil_publico for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "amistad: ver" on public.amistades;
create policy "amistad: ver" on public.amistades for select to authenticated using (auth.uid() in (de, para));
drop policy if exists "amistad: pedir" on public.amistades;
create policy "amistad: pedir" on public.amistades for insert to authenticated with check (de = auth.uid() and estado = 'pendiente');
drop policy if exists "amistad: aceptar" on public.amistades;
create policy "amistad: aceptar" on public.amistades for update to authenticated using (para = auth.uid()) with check (para = auth.uid() and estado = 'aceptada');
drop policy if exists "amistad: quitar" on public.amistades;
create policy "amistad: quitar" on public.amistades for delete to authenticated using (auth.uid() in (de, para));

-- 4) Buscar a alguien por su código (solo devuelve su nombre)
create or replace function public.buscar_codigo(c text) returns table (user_id uuid, nombre text)
language sql stable security definer set search_path = '' as $$
  select p.user_id, p.nombre from public.perfiles p where p.codigo = upper(trim(c)) and p.user_id <> auth.uid();
$$;
revoke all on function public.buscar_codigo(text) from public, anon;
grant execute on function public.buscar_codigo(text) to authenticated;
