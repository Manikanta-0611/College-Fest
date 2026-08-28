import { createClient } from '@supabase/supabase-js';

const envUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL)
  ? import.meta.env.VITE_SUPABASE_URL
  : (typeof process !== 'undefined' && process.env?.SUPABASE_URL ? process.env.SUPABASE_URL : 'https://ymewgdnwnkxruqshjnnr.supabase.co');

const envKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY)
  ? import.meta.env.VITE_SUPABASE_ANON_KEY
  : (typeof process !== 'undefined' && process.env?.SUPABASE_ANON_KEY ? process.env.SUPABASE_ANON_KEY : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZXdnZG53bmt4cnVxc2hqbm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MTg2MjAsImV4cCI6MjEwMzM5NDYyMH0.dUSdZaz-Ke66Y0oO0sJBMbGvKALShYUYO8BLvUUDMgA');

export const supabase = (envUrl && envKey)
  ? createClient(envUrl, envKey)
  : null;

