-- RONAQ COMPANY — Google Sign-In profiles (run after 001, 002, 003).
-- Supabase Dashboard → Authentication → Providers → Google: enable it with a
-- Google Cloud OAuth client. Authorized redirect URI in Google Cloud:
--   https://<project-ref>.supabase.co/auth/v1/callback
-- Supabase Auth → URL Configuration: Site URL https://ronaq-company.vercel.app
-- Redirect URLs: https://ronaq-company.vercel.app/** and
--                https://ronaq-company-admin.vercel.app/**
alter table profiles add column if not exists avatar_url text;
alter table profiles add column if not exists provider text default 'email';
alter table profiles add column if not exists phone text;
alter table profiles add column if not exists last_login_at timestamptz;
alter type user_role add value if not exists 'student';
alter type user_role add value if not exists 'employee';
alter type user_role add value if not exists 'department_manager';
alter type user_role add value if not exists 'ceo';

-- Auto-create a profile row the moment a user signs in (Google or email),
-- so the admin Accounts list always has the signed-in user's data.
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, full_name, avatar_url, provider, last_login_at)
  values (new.id, lower(new.email),
          coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name',''),
          coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture',''),
          coalesce(new.raw_app_meta_data->>'provider','email'), now())
  on conflict (id) do update
    set email = excluded.email, full_name = excluded.full_name,
        avatar_url = excluded.avatar_url, provider = excluded.provider,
        last_login_at = now();
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Users may create/update only their own profile; role changes are admin-only
-- (enforced by the trigger below, admin_all policy from 002 covers admins).
drop policy if exists own_profile_insert on profiles;
create policy own_profile_insert on profiles for insert
  with check (id = auth.uid());
drop policy if exists own_profile_update on profiles;
create policy own_profile_update on profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

create or replace function prevent_role_self_change() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and not is_admin() then
    raise exception 'Role can only be changed by the Super Admin';
  end if;
  return new;
end $$;
drop trigger if exists profiles_role_guard on profiles;
create trigger profiles_role_guard
  before update on profiles
  for each row execute function prevent_role_self_change();

-- One time, after the owner first signs in with Google on the admin site,
-- promote the owner (replace the email with the owner's admin email):
-- update profiles set role='super_admin' where email='<owner-admin-email>';
