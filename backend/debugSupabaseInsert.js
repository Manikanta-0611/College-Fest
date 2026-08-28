import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

console.log('--- SUPABASE DEBUGGING SCRIPT ---');
console.log('Connecting to URL:', supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function debugInsert() {
  const testRegistration = {
    ticket_id: `HNK27-BCA-${Math.floor(1000 + Math.random() * 9000)}`,
    full_name: 'Debug Test Student',
    email: `debug.${Date.now()}@test.com`,
    phone: '9988776655',
    college: 'KLE Society BCA Gangavathi',
    department: 'BCA',
    academic_year: '1st Year',
    selected_events: ['HACKNOVA 24hr Hackathon']
  };

  console.log('Attempting to insert test object:', testRegistration);

  const { data, error, status, statusText } = await supabase
    .from('registrations')
    .insert([testRegistration])
    .select();

  console.log('\n--- SUPABASE RESPONSE ---');
  console.log('HTTP Status Code:', status, statusText);

  if (error) {
    console.error('❌ INSERT FAILED!');
    console.error('Error Code:', error.code);
    console.error('Error Message:', error.message);
    console.error('Error Details:', error.details);
    console.error('Error Hint:', error.hint);
  } else {
    console.log('✅ INSERT SUCCESSFUL!');
    console.log('Returned Data:', data);
  }

  // Fetch count of all rows in table
  const { data: allRows, error: fetchErr } = await supabase.from('registrations').select('*');
  if (fetchErr) {
    console.error('❌ SELECT FAILED:', fetchErr.message);
  } else {
    console.log('\n--- ALL ROWS IN TABLE "registrations" ---');
    console.log(`Total Count: ${allRows.length}`);
    console.table(allRows.map((r) => ({ ticket_id: r.ticket_id, full_name: r.full_name, email: r.email, created_at: r.created_at })));
  }
}

debugInsert();
