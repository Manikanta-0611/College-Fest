import { supabase } from './supabaseClient.js';

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL)
  ? import.meta.env.VITE_API_BASE_URL
  : (typeof window !== 'undefined' && window.location.hostname !== 'localhost' ? '/api' : 'http://localhost:5000/api');

export const registerParticipantAPI = async (formData, selectedEvents, totalFee) => {
  let response;
  try {
    response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        college: formData.college,
        department: formData.department,
        year: formData.year,
        selectedEventIds: formData.selectedEventIds
      })
    });
  } catch (netErr) {
    // If Express backend is down, try direct insert via Supabase client as fallback
    if (supabase) {
      console.warn('⚠️ Express server offline. Attempting direct Supabase registration insert...');
      const cleanEmail = formData.email.trim().toLowerCase();
      const ticketId = `HNK27-${(formData.department || 'BCA').substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const totalFeeNum = (selectedEvents || []).reduce((sum, e) => sum + (e.fee || 0), 0);
      const totalFeeLabel = totalFeeNum === 0 ? 'FREE' : `₹${totalFeeNum}`;

      const newReg = {
        ticket_id: ticketId,
        full_name: formData.name.trim(),
        email: cleanEmail,
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        department: formData.department || 'BCA',
        academic_year: formData.year || '1st Year',
        selected_events: (selectedEvents || []).map(e => e.title)
      };

      const { data, error } = await supabase.from('registrations').insert([newReg]).select().single();
      if (error) {
        throw new Error(`Direct Supabase Registration Error: ${error.message}`);
      }

      return {
        ticketId: data.ticket_id,
        name: data.full_name || data.name,
        email: data.email,
        phone: data.phone,
        college: data.college,
        department: data.department,
        year: data.academic_year || data.year,
        selectedEvents: data.selected_events,
        totalFee: totalFeeLabel,
        registeredAt: new Date(data.created_at).toLocaleDateString()
      };
    }

    throw new Error('Backend server is offline and database client is unavailable. Please check your backend via: cd backend && npm run dev');
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to save registration in Supabase database.');
  }

  return data.ticket;
};

export const lookupTicketAPI = async (query) => {
  if (!query || !query.trim()) return null;
  const cleanQuery = query.trim().toLowerCase();

  // 1. Try fetching via Express Backend API
  try {
    const response = await fetch(`${API_BASE}/ticket/lookup?query=${encodeURIComponent(cleanQuery)}`);
    if (response.ok) {
      const data = await response.json();
      if (data.found && data.ticket) {
        return data.ticket;
      }
    }
  } catch (netErr) {
    console.warn('⚠️ Express Backend API unreached during ticket lookup. Falling back to direct Supabase query:', netErr.message);
  }

  // 2. Fallback: Direct Supabase Client Query
  if (supabase) {
    try {
      console.log(`🔍 Executing direct Supabase ticket search for: "${cleanQuery}"`);
      
      // Step A: Search multi-field or email
      let { data } = await supabase
        .from('registrations')
        .select('*')
        .or(`email.ilike.%${cleanQuery}%,phone.ilike.%${cleanQuery}%,ticket_id.ilike.%${cleanQuery}%`)
        .order('created_at', { ascending: false })
        .limit(1);

      // Step B: Direct ilike on email if no match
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
        return {
          ticketId: record.ticket_id,
          name: record.full_name || record.name || 'Participant',
          email: record.email,
          phone: record.phone,
          college: record.college,
          department: record.department || 'BCA',
          year: record.academic_year || record.year || '1st Year',
          selectedEvents: Array.isArray(record.selected_events) ? record.selected_events : [record.selected_events || 'HACKNOVA Event'],
          totalFee: record.total_fee || 'FREE',
          registeredAt: record.created_at ? new Date(record.created_at).toLocaleDateString() : new Date().toLocaleDateString()
        };
      }
    } catch (sbErr) {
      console.error('❌ Direct Supabase Lookup Error:', sbErr.message);
    }
  }

  return null;
};

