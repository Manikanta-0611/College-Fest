import { supabase } from '../backend/supabaseClient.js';

async function testMultipleMatches() {
  const searchTerm = 'badigarmanikanta01@gmail.com';
  
  // Test with maybeSingle()
  const { data, error } = await supabase
    .from('registrations')
    .select('*')
    .or(`email.ilike.%${searchTerm}%,phone.eq.${searchTerm},ticket_id.ilike.%${searchTerm}%`)
    .maybeSingle();

  console.log('maybeSingle data:', data);
  console.log('maybeSingle error:', error);

  // Test with order and limit(1)
  const { data: listData, error: listError } = await supabase
    .from('registrations')
    .select('*')
    .or(`email.ilike.%${searchTerm}%,phone.eq.${searchTerm},ticket_id.ilike.%${searchTerm}%`)
    .order('created_at', { ascending: false })
    .limit(1);

  console.log('limit(1) data:', listData);
  console.log('limit(1) error:', listError);
}

testMultipleMatches();
