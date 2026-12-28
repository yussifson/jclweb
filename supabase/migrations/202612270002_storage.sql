begin;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
 values ('tonefo-photos','tonefo-photos',false,4194304,array['image/webp']);

-- Product visibility is enforced by the catalogue's own row-level policies.
create policy tonefo_view on storage.objects for select to anon, authenticated
 using (bucket_id='tonefo-photos' and exists(
 select 1 from public.tonefo_products p
 where (p.details->'photos') ? split_part(storage.objects.name,'.',1)
 and storage.objects.name=split_part(storage.objects.name,'.',1)||'.webp'
 ));
create policy tonefo_staff_view on storage.objects for select to authenticated
 using (bucket_id='tonefo-photos' and exists(select 1 from public.tonefo_staff where user_id=(select auth.uid())));
create policy tonefo_staff_add on storage.objects for insert to authenticated
 with check (bucket_id='tonefo-photos' and name ~ '^[0-9a-f-]{36}[.]webp$'
 and exists(select 1 from public.tonefo_staff where user_id=(select auth.uid())));
create policy tonefo_staff_remove on storage.objects for delete to authenticated
 using (bucket_id='tonefo-photos' and exists(select 1 from public.tonefo_staff where user_id=(select auth.uid()))
 and not exists(select 1 from public.tonefo_products p where (p.details->'photos') ? split_part(storage.objects.name,'.',1)));
commit;
