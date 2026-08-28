import { createClient } from '@supabase/supabase-js';

const defaultUrl = 'https://ymewgdnwnkxruqshjnnr.supabase.co';
const defaultKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZXdnZG53bmt4cnVxc2hqbm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MTg2MjAsImV4cCI6MjEwMzM5NDYyMH0.dUSdZaz-Ke66Y0oO0sJBMbGvKALShYUYO8BLvUUDMgA';

const envUrl = import.meta.env?.VITE_SUPABASE_URL || defaultUrl;
const envKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || defaultKey;

export const supabase = createClient(envUrl, envKey);

