// The browser must never fall back to a direct database connection.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../frontend/src/services/apiService.js', import.meta.url), 'utf8');
assert.doesNotMatch(source, /createClient|SUPABASE|supabaseClient/);
console.log('The browser uses the API only.');
