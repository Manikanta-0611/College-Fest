import { supabase } from '../backend/supabaseClient.js';

async function testLookup(query) {
  const searchTerm = query.trim().toLowerCase();
  console.log(`\n--- Testing lookup for: "${searchTerm}" ---`);
  
  // Test current server query:
  const { data: dataCurrent, error: errCurrent } = await supabase
    .from('registrations')
    .select('*')
    .or(`email.ilike.%${searchTerm}%,phone.eq.${searchTerm},ticket_id.ilike.%${searchTerm}%`)
    .maybeSingle();

  console.log('Current Query Result:', dataCurrent);
  if (errCurrent) console.error('Current Query Error:', errCurrent);

  // Test exact email eq / ilike query:
  const { data: dataEq, error: errEq } = await supabase
    .from('registrations')
    .select('*')
    .ilike('email', searchTerm)
    .maybeSingle();

  console.log('Exact Email Query Result:', dataEq);
  if (errEq) console.error('Exact Email Query Error:', errEq);
}

async function run() {
  await testLookup('badigarmanikanta01@gmail.com');
  await testLookup('BADIGARMANIKANTA01@GMAIL.COM');
  await testLookup('aissamkabab@gmail.com');
}

run();
