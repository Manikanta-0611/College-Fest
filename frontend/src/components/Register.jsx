import React, { useState, useEffect, Suspense, lazy } from 'react';
import { eventsData } from '../data/eventsData';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2, AlertCircle, Ticket, Search, User, Mail, Phone, Building, GraduationCap, Loader2 } from 'lucide-react';
import { hapticLight, hapticMedium, hapticHeavy, hapticSuccess } from '../utils/haptics';
import { registerParticipantAPI, lookupTicketAPI } from '../services/apiService';

const TicketModal = lazy(() => import('./TicketModal'));

export default function Register({ preSelectedEvent, onCloseModal }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'KLE Society Degree College, Gangavathi',
    department: 'BCA',
    year: '1st Year',
    selectedEventIds: preSelectedEvent ? [preSelectedEvent.id] : ['hackathon']
  });

  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (preSelectedEvent && !formData.selectedEventIds.includes(preSelectedEvent.id)) {
      setFormData((prev) => ({
        ...prev,
        selectedEventIds: [...prev.selectedEventIds, preSelectedEvent.id]
      }));
    }
  }, [preSelectedEvent]);

  const selectedEvents = eventsData.filter((e) => formData.selectedEventIds.includes(e.id));
  const totalFee = selectedEvents.reduce((sum, e) => sum + (e.fee || 0), 0);

  const handleCheckboxChange = (eventId) => {
    hapticLight();
    setFormData((prev) => {
      const exists = prev.selectedEventIds.includes(eventId);
      if (exists) {
        if (prev.selectedEventIds.length === 1) return prev;
        return { ...prev, selectedEventIds: prev.selectedEventIds.filter((id) => id !== eventId) };
      } else {
        return { ...prev, selectedEventIds: [...prev.selectedEventIds, eventId] };
      }
    });
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required';
    
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || phoneDigits.length < 10 || phoneDigits.length > 15) {
      errs.phone = 'Valid 10 to 12 digit mobile number is required';
    }
    
    if (!formData.college.trim()) errs.college = 'College name is required';
    if (formData.selectedEventIds.length === 0) errs.events = 'Select at least one event';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      hapticHeavy();
      setErrors(validationErrors);
      console.warn('Form validation failed:', validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const ticket = await registerParticipantAPI(formData);

      setSubmittedTicket(ticket);
      hapticSuccess();

      confetti({
        particleCount: 130,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Registration API Error:', err);
      hapticHeavy();
      setErrors({ server: err.message || 'Registration failed. Please check your information and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    setLookupError('');
    if (!lookupQuery.trim()) return;

    setIsSearching(true);
    try {
      const match = await lookupTicketAPI(lookupEmail, lookupQuery);
      if (match) {
        hapticSuccess();
        setSubmittedTicket(match);
      } else {
        hapticHeavy();
        setLookupError('No registration pass found matching those details.');
      }
    } catch (err) {
      hapticHeavy();
      setLookupError('Lookup failed. Please check your network connection.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section id="register" className="section" style={{ background: 'transparent' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem' }}>
          <span className="section-badge">Fest Registration</span>
          <h2 className="section-heading title-font">
            Join <span className="gradient-text">HACKNOVA 2027</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Register below to receive your official QR Entry Pass & unlock all attendee vouchers.
          </p>
        </div>

        {/* Ticket Lookup Retriever Bar */}
        <div
          className="glass-card"
          style={{
            maxWidth: '680px',
            margin: '0 auto 2.5rem',
            padding: '1.25rem 1.5rem',
            borderRadius: '20px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Ticket size={18} className="text-emerald-700" />
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1E7A75' }}>
              Already Registered? Retrieve Your Ticket Pass
            </span>
          </div>

          <form onSubmit={handleLookup} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <input type="email" aria-label="Registered email" placeholder="Registered email" className="form-input"
                required value={lookupEmail} onChange={e => setLookupEmail(e.target.value)} />
            <input
              type="text"
              placeholder="Phone or ticket ID"
              required aria-label="Phone or ticket ID" value={lookupQuery}
              onChange={(e) => setLookupQuery(e.target.value)}
              className="form-input"
            />
            <button type="submit" disabled={isSearching} className="btn btn-primary btn-sm" style={{ borderRadius: '9999px', padding: '0 1.25rem' }}>
              {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} Find Ticket
            </button>
          </form>

          {lookupError && (
            <div style={{ fontSize: '0.8rem', color: '#e53e3e', marginTop: '0.5rem', fontWeight: 600 }}>
              {lookupError}
            </div>
          )}
        </div>

        {/* Main Registration Form */}
        <div
          className="glass-card"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '2.5rem',
            borderRadius: '28px'
          }}
        >
          {/* Server Error Alert Banner */}
          {errors.server && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#dc2626',
                padding: '0.85rem 1.25rem',
                borderRadius: '16px',
                fontSize: '0.9rem',
                fontWeight: 600,
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
            >
              <AlertCircle size={20} />
              <div>{errors.server}</div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            
            {/* Student Personal Info Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }} className="register-form-grid">
              
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <div className="form-error">{errors.name}</div>}
              </div>

              {/* Email Address */}
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  placeholder="rahul@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <div className="form-error">{errors.email}</div>}
              </div>

              {/* Mobile Phone Number */}
              <div className="form-group">
                <label className="form-label">Phone / WhatsApp Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                {errors.phone && <div className="form-error">{errors.phone}</div>}
              </div>

              {/* College Name */}
              <div className="form-group">
                <label className="form-label">College Name *</label>
                <input
                  type="text"
                  placeholder="Your College / Institution Name"
                  className="form-input"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                />
                {errors.college && <div className="form-error">{errors.college}</div>}
              </div>

              {/* Department */}
              <div className="form-group">
                <label className="form-label">Department / Branch</label>
                <select
                  className="form-select"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  <option value="BCA">BCA (Computer Applications)</option>
                  <option value="B.Sc CS">B.Sc Computer Science</option>
                  <option value="B.Tech CS / IT">B.Tech CS / IT</option>
                  <option value="B.Com">B.Com</option>
                  <option value="BBA">BBA</option>
                  <option value="Other">Other Department</option>
                </select>
              </div>

              {/* Year of Study */}
              <div className="form-group">
                <label className="form-label">Year of Study</label>
                <select
                  className="form-select"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year / PG">4th Year / PG</option>
                </select>
              </div>

            </div>

            {/* Event Selection Checklist */}
            <div style={{ marginBottom: '2rem' }}>
              <label className="form-label" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                Select Event(s) You Wish to Join *
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                {eventsData.map((evt) => {
                  const isChecked = formData.selectedEventIds.includes(evt.id);
                  return (
                    <label
                      key={evt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.85rem 1rem',
                        borderRadius: '14px',
                        border: isChecked ? '2px solid #3AB7B1' : '1px solid rgba(255, 255, 255, 0.6)',
                        background: isChecked ? 'rgba(58, 183, 177, 0.12)' : 'rgba(255, 255, 255, 0.6)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleCheckboxChange(evt.id)}
                        style={{ width: '18px', height: '18px', accentColor: '#3AB7B1', cursor: 'pointer' }}
                      />
                      <div style={{ flexGrow: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1E293B' }}>
                          {evt.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#1E7A75', fontWeight: 600 }}>
                          {evt.feeLabel} • {evt.category}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
              {errors.events && <div className="form-error">{errors.events}</div>}
            </div>

            {/* Fee & Submit Summary Bar */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.65)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                borderRadius: '20px',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700, textTransform: 'uppercase' }}>
                  TOTAL REGISTRATION FEE
                </div>
                <div className="title-font" style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1E7A75' }}>
                  {totalFee === 0 ? 'FREE' : `₹${totalFee}`}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569' }}>
                  Includes event participation + entry pass + food vouchers
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-lg"
                style={{ borderRadius: '9999px', minWidth: '220px' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} /> Complete Registration
                  </>
                )}
              </button>
            </div>

          </form>

        </div>

      </div>

      {/* Generated Ticket Modal (Lazy Loaded) */}
      {submittedTicket && (
        <Suspense fallback={null}>
          <TicketModal
            ticketData={submittedTicket}
            onClose={() => setSubmittedTicket(null)}
          />
        </Suspense>
      )}

      <style>{`
        @media (max-width: 768px) {
          .register-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
