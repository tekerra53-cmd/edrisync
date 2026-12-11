-- Grant the approved Google account access to the admin workspace.
-- This preserves provider metadata that Supabase Auth manages, while adding
-- the application role consumed by the dashboard and its RLS policies.

update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
  || jsonb_build_object('role', 'admin')
where lower(email) = 'edrisync@gmail.com';

-- Google OAuth creates a user only on the account's first successful sign-in.
-- Provision the role at that point too, so this migration works whether the
-- account exists before or after deployment.
create or replace function public.grant_edrisync_google_admin()
returns trigger
language plpgsql
security definer
set search_path = auth, public
as $$
begin
  if lower(new.email) = 'edrisync@gmail.com' then
    new.raw_app_meta_data := coalesce(new.raw_app_meta_data, '{}'::jsonb)
      || jsonb_build_object('role', 'admin');
  end if;

  return new;
end;
$$;

drop trigger if exists grant_edrisync_google_admin_on_signup on auth.users;
create trigger grant_edrisync_google_admin_on_signup
before insert on auth.users
for each row execute function public.grant_edrisync_google_admin();
