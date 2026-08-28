import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Users, Search, ShieldCheck, Tag } from 'lucide-react';
import { hapticLight, hapticMedium } from '../utils/haptics';
import { supabase } from '../services/supabaseClient';

export default function AdminModal({ onClose }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const fetchRegistrations = async () => {
    setLoading(true);
    setError('');

    // 1. Try Express backend API first
    try {
      const res = await fetch('http://localhost:5000/api/registrations');
      if (res.ok) {
        const data = await res.json();
        if (data.participants) {
          setRegistrations(data.participants);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('⚠️ Express backend unreached. Attempting direct Supabase query fallback for Admin Dashboard...');
    }

    // 2. Direct Supabase Client fallback if backend server is offline or fails
    if (supabase) {
      try {
        const { data, error: sbErr } = await supabase
          .from('registrations')
          .select('*')
          .order('created_at', { ascending: false });

        if (!sbErr && data) {
          const parsed = data.map((d) => {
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
              name: d.full_name || d.name || 'Participant',
              email: d.email,
              phone: d.phone,
              college: d.college,
              department: d.department || 'BCA',
              year: d.academic_year || d.year || '1st Year',
              selectedEvents: eventsArr.filter(Boolean),
              totalFee: d.total_fee || 'FREE',
              registeredAt: d.created_at
            };
          });

          setRegistrations(parsed);
          setLoading(false);
          return;
        } else if (sbErr) {
          setError(`Supabase Query Error: ${sbErr.message}`);
        }
      } catch (err) {
        setError(`Database connection failed: ${err.message}`);
      }
    } else {
      setError('Backend server offline & Supabase client unavailable.');
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const filtered = registrations.filter((r) => {
    const q = search.toLowerCase();
    const eventMatches = Array.isArray(r.selectedEvents) && r.selectedEvents.some((e) => String(e).toLowerCase().includes(q));
    return (
      (r.name && r.name.toLowerCase().includes(q)) ||
      (r.email && r.email.toLowerCase().includes(q)) ||
      (r.ticketId && r.ticketId.toLowerCase().includes(q)) ||
      (r.phone && r.phone.includes(q)) ||
      eventMatches
    );
  });

  return (
    <div className="modal-overlay" style={{ zIndex: 1100 }}>
      <div
        className="modal-content"
        style={{
          maxWidth: '1080px',
          width: '95%',
          maxHeight: '88vh',
          padding: '2rem',
          borderRadius: '28px',
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(30px)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #3AB7B1 0%, #1E7A75 100%)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="title-font" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1E293B' }}>
                Live Registered Participants
              </h3>
              <div style={{ fontSize: '0.8rem', color: '#1E7A75', fontWeight: 600 }}>
                Direct Cloud Query from Supabase Database ({registrations.length} Total Registrations)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => {
                hapticLight();
                fetchRegistrations();
              }}
              className="btn btn-secondary btn-sm"
              style={{ borderRadius: '9999px', padding: '0.5rem 1rem' }}
              title="Refresh Live Data"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>

            <button
              onClick={() => {
                hapticMedium();
                onClose();
              }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: '0.4rem' }}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Search Input Bar */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search participants by name, email, phone, Ticket ID, or Event name (e.g. Hackathon, WebCraft)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem', background: '#ffffff' }}
            />
            <Search size={18} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          </div>
        </div>

        {/* Loading / Error States */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            <RefreshCw size={28} className="animate-spin" style={{ margin: '0 auto 1rem' }} />
            <div>Fetching live participants and registered events from Supabase...</div>
          </div>
        ) : error ? (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#dc2626', padding: '1.25rem', borderRadius: '16px', fontSize: '0.9rem', fontWeight: 600 }}>
            {error}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
            <Users size={36} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <div>No matching registered participants or events found in Supabase.</div>
          </div>
        ) : (
          /* Table Grid */
          <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: 'rgba(58, 183, 177, 0.1)', color: '#1E7A75', borderBottom: '1px solid #cbd5e1', fontWeight: 700 }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Ticket ID</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Participant Name</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Registered Event(s)</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Email Address</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Phone</th>
                  <th style={{ padding: '0.75rem 1rem' }}>College & Dept</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Registered Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, idx) => {
                  const evts = Array.isArray(r.selectedEvents) ? r.selectedEvents : [];
                  return (
                    <tr key={r.id || idx} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : 'rgba(247, 250, 250, 0.6)' }}>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 800, color: '#3AB7B1', fontFamily: 'monospace' }}>
                        {r.ticketId}
                      </td>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: '#1E293B' }}>
                        {r.name}
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        {evts.length === 0 ? (
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8', italic: 'true' }}>No events listed</span>
                        ) : (
                          <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', maxWidth: '320px' }}>
                            {evts.map((evtTitle, eIdx) => (
                              <span
                                key={eIdx}
                                style={{
                                  background: '#e2efe8',
                                  color: '#2d5a3a',
                                  padding: '0.2rem 0.55rem',
                                  borderRadius: '8px',
                                  fontSize: '0.73rem',
                                  fontWeight: 700,
                                  border: '1px solid #c2dec9',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.25rem'
                                }}
                              >
                                <Tag size={10} /> {evtTitle}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>{r.email}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>{r.phone}</td>
                      <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>
                        {r.college} ({r.department})
                      </td>
                      <td style={{ padding: '0.75rem 1rem', color: '#64748b', fontSize: '0.8rem' }}>
                        {r.registeredAt ? new Date(r.registeredAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

