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
