# Wedding admin

Open `/admin` and enter the admin password. The timeline switch controls the guest navigation and the schedule at `/timeline`. Changes are available on the next visit, when a guest returns to an open tab, or within a minute on an active page.

## Enable the timeline switch

1. Run `TIMELINE_VISIBILITY.sql` in the Supabase SQL Editor. It creates a single setting with the timeline visible by default. Running it again preserves the saved value.
2. In Supabase Authentication → Users, create a confirmed admin user with an email you control and a **new** password. Copy the user's ID.
3. Run the SQL below with that ID to authorize the account. The database checks this admin role on each update.
4. Open `/admin` with your usual panel password and click the timeline switch. Enter the wedding admin account’s email and password in the form and select **Sign in and hide timeline** or **Sign in and show timeline**. The switch then works directly for the rest of the signed-in session. Logging out of the panel also signs out the account.

To use the Supabase account for the entire admin panel, optionally set `NEXT_PUBLIC_ADMIN_EMAIL` to its email in the local and hosting build environments.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"wedding_admin": true}'::jsonb
where id = 'REPLACE_WITH_ADMIN_USER_UUID'::uuid;
```

Change the account password through Supabase Authentication. Guests can read the visibility setting. Only an authenticated wedding admin can update it.

## Existing installations

The login field shows which password the build expects.

- **Admin panel password** opens guest code and song management. The build uses `NEXT_PUBLIC_ADMIN_PASSWORD` when configured, then `REGISTRY_ADMIN_PASSWORD` from older installations. The static site receives a salted password verifier. Click the timeline switch to sign in with a Supabase wedding admin account and save the change.
- **Supabase admin password** appears when `NEXT_PUBLIC_ADMIN_EMAIL` is configured. Use the Supabase Authentication password for that wedding admin account.

Restart the development server or rebuild the static site after changing admin environment settings.
