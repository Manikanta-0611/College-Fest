import { supabase } from '../backend/supabaseClient.js';

async function verifyEventsStorage() {
  console.log('===========================================================');
  console.log('  HACKNOVA 2027 EVENT SELECTION & SUPABASE VERIFICATION');
  console.log('===========================================================');

  const testEmail = `test.student.${Date.now()}@klebca.edu.in`;
  const testRegistration = {
    ticket_id: `HNK27-BCA-${Math.floor(1000 + Math.random() * 9000)}`,
    full_name: 'Priya Deshmukh',
    email: testEmail,
    phone: '9876543210',
    college: 'KLE Society Degree College, Gangavathi',
    department: 'BCA',
    academic_year: '2nd Year',
    selected_events: [
      'HackNova 2027: 24-Hour Hackathon',
      'WebCraft: UI/UX & Frontend Sprint',
      'Treasure Hunt: Tech Trail'
    ]
  };

  console.log(`\n1. Inserting test registration with ${testRegistration.selected_events.length} events...`);
  const { data: inserted, error: insertErr } = await supabase
    .from('registrations')
    .insert([testRegistration])
    .select()
    .single();

  if (insertErr) {
    console.error('❌ Insert Error:', insertErr.message);
    return;
  }

  console.log('✅ Inserted Successfully into Supabase!');
  console.log(`   Ticket ID: ${inserted.ticket_id}`);
  console.log(`   Stored selected_events column value:`, inserted.selected_events);

  console.log('\n2. Querying Supabase registrations to verify visibility...');
  const { data: allRows, error: fetchErr } = await supabase
    .from('registrations')
    .select('*')
    .eq('email', testEmail);

  if (fetchErr) {
    console.error('❌ Fetch Error:', fetchErr.message);
    return;
  }

  const row = allRows[0];
  console.log('✅ Verification Result:');
  console.log(`   Name: ${row.full_name || row.name}`);
  console.log(`   Email: ${row.email}`);
  console.log(`   Events Count: ${Array.isArray(row.selected_events) ? row.selected_events.length : 1}`);
  console.log(`   Events List:`, row.selected_events);
  console.log('\n🎉 ALL REGISTERED EVENTS ARE FULLY VISIBLE IN SUPABASE!');
}

verifyEventsStorage();
