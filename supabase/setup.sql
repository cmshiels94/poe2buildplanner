-- Paste this into the Supabase SQL editor and run it once.
-- First change CHANGE-ME to the site password, in capitals.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists planner;

create table planner.settings (only_row boolean primary key default true check (only_row), password_hash text not null);
insert into planner.settings (password_hash) values (extensions.crypt('CHANGE-ME', extensions.gen_salt('bf', 8)));

create table planner.builds (
  id uuid primary key,
  edit_hash text not null,
  name text not null check (char_length(name) between 1 and 60),
  author text not null default '' check (char_length(author) <= 30),
  code text not null check (char_length(code) < 8000 and code ~ '^FT1~[^~]+~[^~]*~[0-9]+~[0-9a-zSDI.]*$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- Nobody reaches the tables directly. The functions below check the password first.
alter table planner.settings enable row level security;
alter table planner.builds enable row level security;
revoke all on schema planner from public;

create function planner.check_password(pw text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from planner.settings where password_hash = extensions.crypt(coalesce(pw, ''), password_hash)) then
    raise exception 'wrong password' using errcode = '42501';
  end if;
end $$;

create function public.planner_list(pw text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  perform planner.check_password(pw);
  return (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'by', author, 'code', code) order by updated_at desc), '[]') from planner.builds);
end $$;

-- The first save claims a build with a private key kept in that browser. Only that key can change or delete it.
create function public.planner_save(pw text, build_id uuid, edit_key text, build_name text, build_by text, build_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare h text := encode(extensions.digest(coalesce(edit_key, ''), 'sha256'), 'hex');
begin
  perform planner.check_password(pw);
  if char_length(coalesce(edit_key, '')) < 20 then raise exception 'bad key' using errcode = '22023'; end if;
  if not exists (select 1 from planner.builds where id = build_id) and (select count(*) from planner.builds) >= 2000 then
    raise exception 'full' using errcode = '54000';
  end if;
  insert into planner.builds (id, edit_hash, name, author, code) values (build_id, h, build_name, coalesce(build_by, ''), build_code)
  on conflict (id) do update set name = excluded.name, author = excluded.author, code = excluded.code, updated_at = now()
  where planner.builds.edit_hash = h;
  if not found then raise exception 'not your build' using errcode = '42501'; end if;
end $$;

create function public.planner_delete(pw text, build_id uuid, edit_key text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform planner.check_password(pw);
  delete from planner.builds where id = build_id and edit_hash = encode(extensions.digest(coalesce(edit_key, ''), 'sha256'), 'hex');
  if not found then raise exception 'not your build' using errcode = '42501'; end if;
end $$;

revoke all on all functions in schema planner from public;
revoke all on function public.planner_list(text), public.planner_save(text, uuid, text, text, text, text), public.planner_delete(text, uuid, text) from public;
grant execute on function public.planner_list(text), public.planner_save(text, uuid, text, text, text, text), public.planner_delete(text, uuid, text) to anon;
