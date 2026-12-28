begin;
create table public.tonefo_staff(user_id uuid primary key references auth.users(id) on delete cascade);
create table public.tonefo_products(
 id uuid primary key, version integer not null default 1,
 updated_at timestamptz not null default now(), details jsonb not null
);
alter table public.tonefo_staff enable row level security;
alter table public.tonefo_products enable row level security;
revoke all on public.tonefo_staff, public.tonefo_products from anon, authenticated;
grant select on public.tonefo_staff to authenticated;
grant select on public.tonefo_products to anon, authenticated;
create policy own_membership on public.tonefo_staff for select to authenticated
 using (user_id = (select auth.uid()));
create policy catalogue on public.tonefo_products for select to anon, authenticated
 using (details->'published' = 'true'::jsonb);
create policy staff_catalogue on public.tonefo_products for select to authenticated
 using (exists(select 1 from public.tonefo_staff where user_id=(select auth.uid())));

-- Serialise writes so photos shared between duplicates survive removal.
create function public.tonefo_save(product_id uuid, expected_version integer, payload jsonb, added uuid[])
returns uuid[] language plpgsql security definer set search_path = '' as $$
declare
 prior public.tonefo_products%rowtype;
 discarded uuid[];
begin
 if not exists(select 1 from public.tonefo_staff where user_id=auth.uid()) then
  raise exception 'Staff only' using errcode='42501';
 end if;
 lock table public.tonefo_products in share row exclusive mode;
 select * into prior from public.tonefo_products where id=product_id;
 if expected_version is distinct from coalesce(prior.version,0) or (payload is null and prior.id is null)
 then raise exception 'Listing changed' using errcode='40001'; end if;
 if payload is null then
  delete from public.tonefo_products where id=product_id;
 else
  if coalesce(length(trim(payload->>'name')),0) not between 1 and 120
    or jsonb_typeof(payload->'photos') is distinct from 'array'
    or jsonb_array_length(payload->'photos')>5
    or jsonb_typeof(payload->'published') is distinct from 'boolean'
    or (payload->'published'='true'::jsonb and (jsonb_array_length(payload->'photos')=0 or coalesce(trim(payload->>'description'),'')=''))
  then raise exception 'Invalid product'; end if;
  if exists(select 1 from jsonb_array_elements_text(payload->'photos') as photo(key)
   where not (photo.key::uuid=any(coalesce(added,'{}'::uuid[])))
    and not exists(select 1 from public.tonefo_products where details->'photos' ? photo.key))
  then raise exception 'Photo changed' using errcode='40001'; end if;
  insert into public.tonefo_products(id,details) values(product_id,payload)
  on conflict(id) do update set details=excluded.details, version=prior.version+1, updated_at=now();
 end if;
 select array_agg(photo.key::uuid) into discarded from jsonb_array_elements_text(prior.details->'photos') as photo(key)
 where not exists(select 1 from public.tonefo_products where details->'photos' ? photo.key);
 return coalesce(discarded,'{}'::uuid[]);
end $$;
revoke all on function public.tonefo_save(uuid,integer,jsonb,uuid[]) from public, anon;
grant execute on function public.tonefo_save(uuid,integer,jsonb,uuid[]) to authenticated;
commit;
