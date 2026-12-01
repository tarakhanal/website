# Wedding admin

Open `/admin` and enter the admin password. The timeline switch controls the guest navigation and the schedule at `/timeline`. Changes are available on the next visit, when a guest returns to an open tab, or within a minute on an active page.

## Enable the timeline switch

1. Run `TIMELINE_VISIBILITY.sql` in the Supabase SQL Editor. It creates a single setting with the timeline visible by default. Running it again preserves the saved value.
2. In Supabase Authentication → Users, create a confirmed admin user with an email you control and a **new** password. Copy the user's ID.
3. Run the SQL below with that ID to authorize the account. The database checks this admin role on each update.
4. Set `NEXT_PUBLIC_ADMIN_EMAIL` to that account's email in your local and hosting build environments. Restart the dev server or rebuild the static site. Sign into `/admin` with the new account password. Only the email goes in the build environment.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"wedding_admin": true}'::jsonb
where id = 'REPLACE_WITH_ADMIN_USER_UUID'::uuid;
```

Change the account password through Supabase Authentication. Guests can read the visibility setting. Only an authenticated wedding admin can update it.

## Existing installations

Without `NEXT_PUBLIC_ADMIN_EMAIL`, the existing password login still opens guest code and song management. The timeline switch displays setup instructions. The previous `NEXT_PUBLIC_ADMIN_PASSWORD` is bundled into that public static build. Choose a different password for the Supabase account.
