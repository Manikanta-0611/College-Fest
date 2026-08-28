import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { supabase } from './supabaseClient.js';
import { eventsData } from './data/eventsData.js';
import { vouchersData } from './data/vouchersData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    fest: 'HACKNOVA 2027',
    supabaseConnected: Boolean(supabase),
    timestamp: new Date().toISOString()
  });
});

// GET All Registered Participants (Admin View)
app.get('/api/registrations', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error fetching registrations from Supabase:', error.message);
        return res.status(500).json({ error: `Supabase Error: ${error.message}` });
      }

      return res.json({
        total: data.length,
        participants: data.map((d) => {
          let eventsArr = [];
          if (Array.isArray(d.selected_events)) {
            eventsArr = d.selected_events;
          } else if (typeof d.selected_events === 'string') {
            try {
              eventsArr = d.selected_events.startsWith('[') ? JSON.parse(d.selected_events) : [d.selected_events];
            } catch (e) {
              eventsArr = [d.selected_events];
            }
          }

          return {
            id: d.id,
            ticketId: d.ticket_id,
            name: d.full_name || d.name,
            email: d.email,
            phone: d.phone,
            college: d.college,
            department: d.department,
            year: d.academic_year || d.year,
            selectedEvents: eventsArr.filter(Boolean),
            totalFee: d.total_fee || 'FREE',
            registeredAt: d.created_at
          };
        })
      });
    }

    res.json({ total: 0, participants: [] });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

// GET All Events
app.get('/api/events', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase.from('events').select('*');
      if (!error && data && data.length > 0) {
        return res.json(data);
      }
    }
    res.json(eventsData);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events dataset', details: err.message });
  }
});

// GET All Vouchers
app.get('/api/vouchers', (req, res) => {
  res.json(vouchersData);
});

// POST Register Participant (Stores directly in Supabase table "registrations")
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone, college, department, year, selectedEventIds } = req.body;

    console.log(`📥 Received Registration Request for: "${name}" (${email})`);

    if (!name || !email || !phone || !college || !selectedEventIds || selectedEventIds.length === 0) {
      return res.status(400).json({
        error: 'Missing required registration details. Please complete all fields.'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    if (!supabase) {
      console.error('❌ Supabase Client is NOT connected. Check backend/.env credentials!');
      return res.status(500).json({
        error: 'Supabase Database is not connected on server. Check backend/.env credentials.'
      });
    }

    // 1. Duplicate Email Check in Supabase
    const { data: existingReg, error: checkError } = await supabase
      .from('registrations')
      .select('ticket_id, email, full_name')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (checkError) {
      console.error('⚠️ Supabase Email Check Warning:', checkError.message);
    }

    if (existingReg) {
      console.warn(`⚠️ Registration blocked: Email "${cleanEmail}" already exists in Supabase under Ticket ID "${existingReg.ticket_id}"`);
      return res.status(409).json({
        error: `The email "${cleanEmail}" is already registered for HACKNOVA 2027 under Ticket ID ${existingReg.ticket_id}. Use the "Retrieve Ticket" search bar above to view your entry pass.`
      });
    }

    // 2. Prepare event details & fee calculation
    const selectedEvts = eventsData.filter((e) => selectedEventIds.includes(e.id));
    const selectedEventTitles = selectedEvts.map((e) => e.title);
    const totalFeeNum = selectedEvts.reduce((sum, e) => sum + (e.fee || 0), 0);
    const totalFeeLabel = totalFeeNum === 0 ? 'FREE' : `₹${totalFeeNum}`;

    // Unique Ticket ID e.g. HNK27-BCA-8492
    const ticketId = `HNK27-${(department || 'BCA').substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newRegistration = {
      ticket_id: ticketId,
      full_name: name.trim(),
      email: cleanEmail,
      phone: cleanPhone,
      college: college.trim(),
      department: department || 'BCA',
      academic_year: year || '1st Year',
      selected_events: selectedEventTitles
    };

    // 3. Insert Record directly into Supabase Table "registrations"
    const { data, error: insertError } = await supabase
      .from('registrations')
      .insert([newRegistration])
      .select()
      .single();

    if (insertError) {
      console.error('❌ Supabase Database Insert Error:', insertError.message, insertError.details);
      return res.status(500).json({
        error: `Failed to insert record into Supabase: ${insertError.message}`
      });
    }

    console.log(`✅ SUCCESS! Saved Participant "${data.full_name || data.name}" to Supabase with Ticket ID: ${data.ticket_id}`);

    return res.status(201).json({
      message: 'Registration successfully saved to Supabase',
      ticket: {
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
      }
    });
  } catch (err) {
    console.error('❌ Registration Endpoint Exception:', err);
    res.status(500).json({
      error: 'An unexpected server error occurred during registration.',
      details: err.message
    });
  }
});

// GET Ticket Lookup (Search by Ticket ID, Email, or Phone)
app.get('/api/ticket/lookup', async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: 'Search query required.' });
    }

    const searchTerm = query.trim().toLowerCase();

    if (supabase) {
      // 1. Try multi-field search (ordering by created_at desc to fetch the latest entry if multiple exist)
      let { data, error } = await supabase
        .from('registrations')
        .select('*')
        .or(`email.ilike.%${searchTerm}%,phone.ilike.%${searchTerm}%,ticket_id.ilike.%${searchTerm}%`)
        .order('created_at', { ascending: false })
        .limit(1);

      if (error) {
        console.warn('⚠️ Primary Supabase search warning:', error.message);
      }

      // 2. Fallback: Direct exact or ilike email search if primary yielded no row
      if (!data || data.length === 0) {
        const emailRes = await supabase
          .from('registrations')
          .select('*')
          .ilike('email', searchTerm)
          .order('created_at', { ascending: false })
          .limit(1);

        if (emailRes.data && emailRes.data.length > 0) {
          data = emailRes.data;
        }
      }

      // 3. Fallback: Direct ticket_id lookup if user typed partial ticket ID
      if (!data || data.length === 0) {
        const ticketRes = await supabase
          .from('registrations')
          .select('*')
          .ilike('ticket_id', `%${searchTerm}%`)
          .order('created_at', { ascending: false })
          .limit(1);

        if (ticketRes.data && ticketRes.data.length > 0) {
          data = ticketRes.data;
        }
      }

      if (data && data.length > 0) {
        const record = data[0];
        return res.json({
          found: true,
          ticket: {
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
          }
        });
      }
    }

    res.status(404).json({ found: false, error: 'No entry pass found matching that email, phone, or Ticket ID.' });
  } catch (err) {
    console.error('❌ Ticket Lookup Endpoint Error:', err);
    res.status(500).json({ error: 'Lookup failed due to a server error.', details: err.message });
  }
});

// Serve production static frontend build assets if dist directory exists
const frontendDistPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendDistPath));

app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    return res.sendFile(path.join(frontendDistPath, 'index.html'), (err) => {
      if (err) next();
    });
  }
  next();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 HACKNOVA 2027 Express Server listening on port ${PORT}`);
});
