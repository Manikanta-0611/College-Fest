import express from 'express';
import { timingSafeEqual, randomUUID } from 'node:crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { supabase } from './supabaseClient.js';
import { eventsData } from './data/eventsData.js';
import { vouchersData } from './data/vouchersData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
function feeFor(row) {
  if (row.total_fee) return row.total_fee;
  const fee = eventsData.filter(e => row.selected_events?.includes(e.title))
    .reduce((sum, e) => sum + (e.fee || 0), 0);
  return fee ? '₹' + fee : 'FREE';
}

const PORT = process.env.PORT || 5000;

app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
app.use(express.json());

// A configured client can still point to a paused or inaccessible project.
app.get('/api/health', async (req, res) => {
  let connected = false;
  if (supabase) {
    try {
      const { error } = await supabase.from('registrations')
        .select('ticket_id', { head: true }).limit(1).retry(false)
        .abortSignal(AbortSignal.timeout(5000));
      connected = !error;
    } catch {
      // Keep the public catalog available during a database outage.
    }
  }
  res.json({
    status: 'online',
    fest: 'HACKNOVA 2027',
    supabaseConfigured: Boolean(supabase),
    supabaseConnected: connected,
    timestamp: new Date().toISOString()
  });
});

function adminOnly(req, res, next) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return res.status(503).json({error: 'Admin access is disabled.'});
  const expected = Buffer.from('Bearer ' + password);
  const value = Buffer.from(req.get('authorization') || '');
  if (value.length !== expected.length || !timingSafeEqual(value, expected)) {
    return res.status(401).json({error: 'Admin authorization required.'});
  }
  next();
}

// GET All Registered Participants (Admin View)
app.get('/api/registrations', adminOnly, async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
      return res.status(500).json({ error: 'Unable to load registrations.' });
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
            totalFee: feeFor(d),
            registeredAt: d.created_at
          };
        })
      });
    }

    res.status(503).json({error: 'Registration service is not configured.'});
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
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
    res.status(500).json({ error: 'Failed to fetch events dataset' });
  }
});

// GET All Vouchers
app.get('/api/vouchers', (req, res) => {
  res.json(vouchersData);
});

// POST Register Participant (Stores directly in Supabase table "registrations")
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone, college, department, year, selectedEventIds } = req.body || {};

    if (!name || !email || !phone || !college || !Array.isArray(selectedEventIds) || selectedEventIds.length === 0) {
      return res.status(400).json({
        error: 'Missing required registration details. Please complete all fields.'
      });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    if (!supabase) {
      console.error('❌ Supabase Client is NOT connected. Check backend/.env credentials!');
      return res.status(503).json({
        error: 'Registration service is not configured.'
      });
    }

    // 1. Duplicate Email Check in Supabase
    const { data: existingReg, error: checkError } = await supabase
      .from('registrations')
      .select('ticket_id')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (checkError) return res.status(503).json({error: 'Registration service unavailable.'});
    if (existingReg) {
      return res.status(409).json({error: 'Email already registered. Use Retrieve Ticket with your original details.'});
    }

    // 2. Prepare event details & fee calculation
    const selectedEvts = eventsData.filter((e) => selectedEventIds.includes(e.id));
    if (!selectedEvts.length) return res.status(400).json({error: 'Choose an available event.'});
    const selectedEventTitles = selectedEvts.map((e) => e.title);
    const totalFeeNum = selectedEvts.reduce((sum, e) => sum + (e.fee || 0), 0);
    const totalFeeLabel = totalFeeNum === 0 ? 'FREE' : `₹${totalFeeNum}`;

    const ticketId = 'HNK27-' + randomUUID().slice(0, 18).replaceAll('-', '').toUpperCase();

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
      return res.status(500).json({
        error: 'Unable to save registration.'
      });
    }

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

    res.status(500).json({
      error: 'An unexpected server error occurred during registration.',
    });
  }
});

// Keep attendee details out of URLs, HTTP caches and partial-match searches.
app.post('/api/ticket/lookup', async (req, res) => {
  try {
    const { email, query } = req.body || {};
    if (typeof email !== 'string' || typeof query !== 'string' || !email.trim() || !query.trim()) {
      return res.status(400).json({error: 'Enter the registered email and phone or ticket ID.'});
    }
    if (!supabase) return res.status(503).json({error: 'Registration service unavailable.'});
    const term = query.trim();
    const ticket = /^HNK27-/i.test(term);
    const { data, error } = await supabase.from('registrations')
      .select('*').eq('email', email.trim().toLowerCase())
      .eq(ticket ? 'ticket_id' : 'phone', ticket ? term.toUpperCase() : term).limit(1);
    if (error) return res.status(503).json({error: 'Ticket service unavailable.'});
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
          totalFee: feeFor(record),
          registeredAt: record.created_at ? new Date(record.created_at).toLocaleDateString() : new Date().toLocaleDateString()
        }
      });
    }

    res.status(404).json({ found: false, error: 'No entry pass found matching those details.' });
  } catch (err) {

    res.status(500).json({ error: 'Lookup failed due to a server error.' });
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

export { app };
if (process.argv[1] === __filename) app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 HACKNOVA 2027 Express Server listening on port ${PORT}`);
});
