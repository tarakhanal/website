-- Run once in the Supabase SQL Editor. Re-running preserves the current setting.
begin;

create table if not exists public.page_visibility (
  page text primary key check (page = 'timeline'),
  visible boolean not null default true
);
insert into public.page_visibility (page, visible) values ('timeline', true)
on conflict (page) do nothing;

alter table public.page_visibility enable row level security;
revoke all on public.page_visibility from public, anon, authenticated;
grant select on public.page_visibility to anon, authenticated;
grant update (visible) on public.page_visibility to authenticated;

drop policy if exists "Read page visibility" on public.page_visibility;
create policy "Read page visibility" on public.page_visibility
  for select to anon, authenticated using (true);

drop policy if exists "Wedding admins set visibility" on public.page_visibility;
create policy "Wedding admins set visibility" on public.page_visibility
  for update to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'wedding_admin' = 'true')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'wedding_admin' = 'true');

commit;
