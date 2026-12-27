-- Wunschliste: Datenbank für Supabase. Im SQL Editor einfügen und ausführen.
-- Niemand greift direkt auf Tabellen zu. Alles läuft über die Funktionen unten.
create schema if not exists wl;
revoke all on schema wl from public;

create table if not exists wl.lists (
  id text primary key check (id ~ '^[A-Za-z0-9]{20,40}$'),          -- steckt im Link für Gäste
  edit_hash bytea not null unique,                                  -- nur der Hash des geheimen Bearbeitungs-Schlüssels
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create table if not exists wl.gifts (
  id bigint generated always as identity primary key,
  list_id text not null references wl.lists(id) on delete cascade,
  wish_id text not null,
  wish_title text not null,
  device_hash bytea not null,
  name text not null check (length(name) between 1 and 40),
  amount numeric(10,2) check (amount > 0),                          -- leer = ganzes Geschenk
  organizer boolean not null default false,
  pay text not null default '' check (length(pay) <= 80),
  created_at timestamptz not null default now()
);
create index if not exists gifts_list on wl.gifts(list_id, wish_id);
create unique index if not exists gifts_one_full on wl.gifts(list_id, wish_id) where amount is null;
create unique index if not exists gifts_one_org on wl.gifts(list_id, wish_id) where organizer;
alter table wl.lists enable row level security;
alter table wl.gifts enable row level security;

create or replace function wl.h(t text) returns bytea language sql immutable set search_path = '' as
$$ select pg_catalog.sha256(pg_catalog.convert_to(t, 'UTF8')) $$;

-- Liste anlegen oder ändern
create or replace function public.wl_save(p_id text, p_edit text, p_data jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare v_date date; v_exp timestamptz; v_hash bytea;
begin
  if p_id is null or p_id !~ '^[A-Za-z0-9]{20,40}$' or p_edit is null or p_edit !~ '^[A-Za-z0-9]{30,60}$' or p_edit = p_id then raise exception 'WL_BAD'; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or jsonb_typeof(p_data->'wishes') is distinct from 'array'
     or jsonb_array_length(p_data->'wishes') > 100 or octet_length(p_data::text) > 3000000 then raise exception 'WL_BAD'; end if;
  if (p_data->>'date') ~ '^\d{4}-\d\d-\d\d$' then
    begin v_date := (p_data->>'date')::date; exception when others then v_date := null; end;
  end if;
  -- automatische Löschung: 90 Tage nach dem Fest, ohne Datum nach 400 Tagen
  v_exp := least(greatest(coalesce(v_date + 90, current_date + 400), current_date + 30), current_date + 800);
  delete from wl.lists where expires_at < now();
  select edit_hash into v_hash from wl.lists where id = p_id for update;
  if found then
    if v_hash <> wl.h(p_edit) then raise exception 'WL_DENIED'; end if;
    update wl.lists set data = p_data, updated_at = now(), expires_at = v_exp where id = p_id;
  else
    if (select count(*) from wl.lists where created_at > now() - interval '1 day') >= 200 then raise exception 'WL_BUSY'; end if;
    insert into wl.lists(id, edit_hash, data, expires_at) values (p_id, wl.h(p_edit), p_data, v_exp);
  end if;
end $$;

-- Liste für Gäste, ohne Namen anderer Schenkender
create or replace function public.wl_get(p_id text, p_device text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_data jsonb; v_g jsonb; d bytea := wl.h(coalesce(p_device, ''));
begin
  select data into v_data from wl.lists where id = p_id and expires_at > now();
  if not found then raise exception 'WL_NONE'; end if;
  select coalesce(jsonb_object_agg(wish_id, x), '{}') into v_g from (
    select wish_id, jsonb_build_object(
      'full', bool_or(amount is null), 'sum', coalesce(sum(amount), 0), 'me', bool_or(device_hash = d),
      'org', bool_or(organizer),
      'orgName', case when bool_or(device_hash = d) then max(name) filter (where organizer) end,
      'pay', case when bool_or(device_hash = d) then max(pay) filter (where organizer) end) x
    from wl.gifts where list_id = p_id group by wish_id) s;
  return jsonb_build_object('data', v_data, 'gifts', v_g);
end $$;

-- Eigene Liste auf einem anderen Gerät öffnen. Verrät keine Reservierungen.
create or replace function public.wl_owner(p_edit text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', id, 'data', data) from wl.lists where edit_hash = wl.h(p_edit) and expires_at > now() $$;

create or replace function public.wl_give(p_id text, p_wish text, p_device text, p_name text,
  p_amount numeric default null, p_org boolean default false, p_pay text default '') returns void
language plpgsql security definer set search_path = '' as $$
declare v_data jsonb; w jsonb; v_sum numeric; v_price numeric; v_n int;
begin
  if coalesce(length(p_device), 0) < 20 or length(btrim(coalesce(p_name, ''))) not between 1 and 40 then raise exception 'WL_BAD'; end if;
  select data into v_data from wl.lists where id = p_id and expires_at > now() for update;  -- Sperre gegen gleichzeitiges Reservieren
  if not found then raise exception 'WL_NONE'; end if;
  select e into w from jsonb_array_elements(v_data->'wishes') e where e->>'id' = p_wish limit 1;
  if w is null then raise exception 'WL_GONE'; end if;
  select coalesce(sum(amount), 0), count(*) into v_sum, v_n from wl.gifts where list_id = p_id and wish_id = p_wish;
  if exists (select 1 from wl.gifts where list_id = p_id and wish_id = p_wish and amount is null) then raise exception 'WL_TAKEN'; end if;
  if p_amount is null then
    if v_n > 0 then raise exception 'WL_TAKEN'; end if;
  else
    if coalesce((w->>'pool')::boolean, false) is not true or p_amount <= 0 or p_amount > 100000 or v_n >= 60 then raise exception 'WL_BAD'; end if;
    v_price := nullif(w->>'price', '')::numeric;
    if v_price is not null and v_sum + p_amount > v_price then raise exception 'WL_TOOMUCH'; end if;
    if p_org and exists (select 1 from wl.gifts where list_id = p_id and wish_id = p_wish and organizer) then p_org := false; end if;
  end if;
  insert into wl.gifts(list_id, wish_id, wish_title, device_hash, name, amount, organizer, pay)
  values (p_id, p_wish, left(coalesce(w->>'title', ''), 120), wl.h(p_device), btrim(p_name), p_amount,
    p_amount is not null and coalesce(p_org, false), case when p_amount is not null and p_org then left(btrim(coalesce(p_pay, '')), 80) else '' end);
end $$;

-- Eigene Reservierung zurücknehmen
create or replace function public.wl_undo(p_id text, p_wish text, p_device text) returns void
language sql security definer set search_path = '' as $$
  delete from wl.gifts where list_id = p_id and wish_id = p_wish and device_hash = wl.h(p_device) $$;

-- Danke-Liste. Mit Datum erst ab dem Festtag, damit die Überraschung hält.
create or replace function public.wl_thanks(p_edit text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare l wl.lists; v jsonb;
begin
  select * into l from wl.lists where edit_hash = wl.h(p_edit);
  if not found then raise exception 'WL_DENIED'; end if;
  if (l.data->>'date') ~ '^\d{4}-\d\d-\d\d$' and (l.data->>'date') > to_char(now() at time zone 'Europe/Zurich', 'YYYY-MM-DD') then raise exception 'WL_EARLY'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('wish', wish_id, 'title', wish_title, 'name', name, 'amount', amount) order by id), '[]') into v from wl.gifts where list_id = l.id;
  return v;
end $$;

create or replace function public.wl_delete(p_edit text) returns void
language sql security definer set search_path = '' as $$ delete from wl.lists where edit_hash = wl.h(p_edit) $$;

do $$ declare f text; begin
  foreach f in array array['wl_save(text,text,jsonb)','wl_get(text,text)','wl_owner(text)','wl_give(text,text,text,text,numeric,boolean,text)','wl_undo(text,text,text)','wl_thanks(text)','wl_delete(text)'] loop
    execute 'revoke all on function public.' || f || ' from public';
    execute 'grant execute on function public.' || f || ' to anon, authenticated';
  end loop;
end $$;
notify pgrst, 'reload schema';
