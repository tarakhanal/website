import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';

export function isWeddingAdmin(user?: User | null) {
  const role = user?.app_metadata.wedding_admin;
  return role === true || role === 'true';
}

export async function signInWeddingAdmin(email: string, password: string): Promise<string | null> {
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) {
    if (error.code === 'invalid_credentials') return 'Check the email and password for your Supabase wedding admin account.';
    if (error.code === 'email_not_confirmed') return 'Confirm the email address for this Supabase account, then sign in again.';
    return 'Could not sign in to Supabase. Please try again.';
  }
  if (isWeddingAdmin(data.user)) return null;

  await supabase.auth.signOut({ scope: 'local' });
  return 'Supabase accepted these credentials. This account needs the wedding_admin role to change the timeline. Follow step 3 in ADMIN_PASSWORD.md for this account, then sign in again.';
}
