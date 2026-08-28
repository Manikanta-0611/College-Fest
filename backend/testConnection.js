import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testMultipleInserts() {
  console.log('Inserting test participants...');

  const newParticipants = [
    {
      ticket_id: `HNK27-BCA-${Math.floor(1000 + Math.random() * 9000)}`,
      full_name: 'Rohan Kumar',
      email: `rohan.${Date.now()}@example.com`,
      phone: '9876500001',
      college: 'KLE Society Degree College, Gangavathi',
      department: 'BCA',
      academic_year: '1st Year',
      selected_events: ['HACKNOVA 24hr Hackathon']
    },
    {
      ticket_id: `HNK27-BCA-${Math.floor(1000 + Math.random() * 9000)}`,
      full_name: 'Sneha Patil',
      email: `sneha.${Date.now()}@example.com`,
      phone: '9876500002',
      college: 'KLE Society Degree College, Gangavathi',
      department: 'BCA',
      academic_year: '3rd Year',
      selected_events: ['WebCraft UI/UX', 'Esports BGMI']
    }
  ];

  const { data, error } = await supabase.from('registrations').insert(newParticipants).select();

  if (error) {
    console.error('❌ Insert Error:', error.message);
  } else {
    console.log(`✅ Successfully inserted ${data.length} new participants into Supabase!`);
  }

  // Fetch all rows to show current table content
  const { data: allRows } = await supabase.from('registrations').select('ticket_id, full_name, email');
  console.log('\nCurrent Rows in Supabase Database:');
  console.table(allRows);
}

testMultipleInserts();
