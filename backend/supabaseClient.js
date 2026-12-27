import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

dotenv.config({path: fileURLToPath(new URL('./.env', import.meta.url)), quiet: true});
const url = process.env.SUPABASE_URL?.trim();
// Support existing hosts during migration to server-only database access.
const key = process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_ANON_KEY?.trim();
export const supabase = url && key ? createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
}) : null;
