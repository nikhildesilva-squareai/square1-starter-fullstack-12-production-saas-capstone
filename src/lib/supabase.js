// TODO: import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * Create and export a Supabase browser client.
 * @returns {import('@supabase/supabase-js').SupabaseClient}
 */
function getSupabaseClient() {
  // TODO: implement Supabase client initialisation
  throw new Error('TODO: implement');
}

/**
 * Create a Supabase admin client using the service-role key.
 * Use only in server-side code (API routes, server actions).
 * @returns {import('@supabase/supabase-js').SupabaseClient}
 */
function getSupabaseAdmin() {
  // TODO: implement admin client with service-role key
  throw new Error('TODO: implement');
}

module.exports = { getSupabaseClient, getSupabaseAdmin };
