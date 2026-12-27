-- Configure SUPABASE_SECRET_KEY on the backend before applying to an existing project.
begin;
alter table public.registrations enable row level security;
drop policy if exists "Allow Public Registrations Insert" on public.registrations;
drop policy if exists "Allow Public Registrations Select" on public.registrations;
revoke all on public.registrations from public, anon, authenticated;
grant select, insert on public.registrations to service_role;
commit;
