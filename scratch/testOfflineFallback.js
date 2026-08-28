import { supabase } from '../frontend/src/services/supabaseClient.js';

async function testDirectSupabaseLookup(query) {
  const cleanQuery = query.trim().toLowerCase();
  console.log(`\nTesting Direct Supabase lookup for: "${cleanQuery}"`);

  let { data, error } = await supabase
    .from('registrations')
    .select('*')
    .or(`email.ilike.%${cleanQuery}%,phone.ilike.%${cleanQuery}%,ticket_id.ilike.%${cleanQuery}%`)
    .order('created_at', { ascending: false })
    .limit(1);

  if (!data || data.length === 0) {
    const resEmail = await supabase
      .from('registrations')
      .select('*')
      .ilike('email', cleanQuery)
      .order('created_at', { ascending: false })
      .limit(1);
    if (resEmail.data && resEmail.data.length > 0) {
      data = resEmail.data;
    }
  }

  if (data && data.length > 0) {
    const record = data[0];
    console.log('✅ Found record:', {
      ticketId: record.ticket_id,
      name: record.full_name || record.name,
      email: record.email,
      phone: record.phone
    });
  } else {
    console.error('❌ Record not found', error);
  }
}

testDirectSupabaseLookup('aissamkabab@gmail.com');
