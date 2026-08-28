import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const rawUrl = process.env.SUPABASE_URL ? process.env.SUPABASE_URL.trim() : '';
const rawKey = process.env.SUPABASE_ANON_KEY ? process.env.SUPABASE_ANON_KEY.trim() : '';

const defaultUrl = 'https://ymewgdnwnkxruqshjnnr.supabase.co';
const defaultKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZXdnZG53bmt4cnVxc2hqbm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MTg2MjAsImV4cCI6MjEwMzM5NDYyMH0.dUSdZaz-Ke66Y0oO0sJBMbGvKALShYUYO8BLvUUDMgA';

// Ensure URL starts with http:// or https://
const isValidUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url.trim());

const targetUrl = isValidUrl(rawUrl) ? rawUrl : defaultUrl;
const targetKey = rawKey && rawKey.length > 20 ? rawKey : defaultKey;

let client = null;
try {
  if (isValidUrl(targetUrl) && targetKey) {
    client = createClient(targetUrl, targetKey);
  }
} catch (err) {
  console.error('❌ Failed to initialize Supabase client:', err.message);
  try {
    client = createClient(defaultUrl, defaultKey);
  } catch (fallbackErr) {
    console.error('❌ Fallback Supabase client initialization error:', fallbackErr.message);
  }
}

export const supabase = client;

