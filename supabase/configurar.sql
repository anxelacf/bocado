-- Mapetito: pega todo esto en Supabase → SQL Editor → Run (una sola vez).

-- 1) Tabla con los datos de cada persona (sitios, listas, notas…)
create table if not exists public.mapetito (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.mapetito enable row level security;
grant select, insert, update, delete on public.mapetito to authenticated;
drop policy if exists "cada uno lo suyo" on public.mapetito;
create policy "cada uno lo suyo" on public.mapetito for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2) Carpeta privada para las fotos (cada persona en su subcarpeta)
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', false)
  on conflict (id) do nothing;
drop policy if exists "fotos propias" on storage.objects;
create policy "fotos propias" on storage.objects for all to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

-- 3) Borrar la propia cuenta desde la app (lo exigen Apple y Google)
create or replace function public.borrar_mi_cuenta() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from public.mapetito where user_id = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.borrar_mi_cuenta() from public, anon;
grant execute on function public.borrar_mi_cuenta() to authenticated;
