begin;
alter table public.tonefo_staff add column role text not null default 'staff'
 check (role in ('staff','super_admin'));

-- Bootstrap the first super admin separately using a verified auth user ID.
-- Membership changes through the dashboard can only affect ordinary staff.
create function public.tonefo_manage(operation text, target text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare member uuid;
begin
 if not exists(select 1 from public.tonefo_staff where user_id=auth.uid() and role='super_admin')
 then raise exception 'Super admin required' using errcode='42501'; end if;
 if operation='grant' then
  select id into strict member from auth.users where lower(email)=lower(trim(target))
   and email_confirmed_at is not null and deleted_at is null;
  insert into public.tonefo_staff(user_id) values(member) on conflict do nothing;
 elsif operation='revoke' then
  delete from public.tonefo_staff where user_id=target::uuid and role='staff';
 elsif operation is distinct from 'list' then raise exception 'Invalid action'; end if;
 return (select jsonb_agg(jsonb_build_object('id',s.user_id,'email',u.email,'role',s.role) order by u.email)
   from public.tonefo_staff s join auth.users u on u.id=s.user_id);
end $$;
revoke all on function public.tonefo_manage(text,text) from public,anon;
grant execute on function public.tonefo_manage(text,text) to authenticated;

create function public.tonefo_guard_delete() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from public.tonefo_staff where user_id=auth.uid() and role='super_admin')
 then raise exception 'Super admin required' using errcode='42501'; end if;
 return old;
end $$;
revoke all on function public.tonefo_guard_delete() from public,anon,authenticated;
create trigger tonefo_guard_delete before delete on public.tonefo_products
 for each row execute function public.tonefo_guard_delete();
commit;
