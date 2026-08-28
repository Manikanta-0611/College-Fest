import React from 'react';
import { X, Trophy, Clock, MapPin, Users, AlertCircle, Sparkles } from 'lucide-react';

export default function EventModal({ event, onClose, onRegister }) {
  if (!event) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ padding: '0', overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner Header */}
        <div style={{ position: 'relative', height: '220px' }}>
          <img
            src={event.banner}
            alt={event.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, transparent 100%)'
            }}
          />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#0f172a',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            <X size={20} />
          </button>

          <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.5rem', right: '1.5rem', color: '#ffffff' }}>
            <span
              style={{
                background: '#0d9488',
                color: '#ffffff',
                padding: '0.25rem 0.75rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase'
              }}
            >
              {event.category}
            </span>
            <h3 className="title-font" style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.4rem', color: '#ffffff' }}>
              {event.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.75rem' }}>
          {/* Details Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: '#f0fdfa', padding: '0.75rem', borderRadius: '12px', border: '1px solid #ccfbf1' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Trophy size={14} className="text-teal-600" /> PRIZE POOL
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0d9488', marginTop: '0.2rem' }}>
                {event.prize}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Users size={14} /> TEAM SIZE
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginTop: '0.2rem' }}>
                {event.teamSize}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={14} /> TIME & DATE
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', marginTop: '0.2rem' }}>
                {event.time}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={14} /> VENUE
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', marginTop: '0.2rem' }}>
                {event.venue}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
              Event Overview
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6 }}>
              {event.shortDesc}
            </p>
          </div>

          {/* Official Rules & Guidelines */}
          <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '1.75rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <AlertCircle size={18} className="text-teal-600" /> Official Rules & Guidelines
            </h4>
            <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
              {event.rules.map((rule, idx) => (
                <li key={idx} style={{ fontSize: '0.875rem', color: '#334155', marginBottom: '0.4rem', lineHeight: 1.5 }}>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          {/* Modal Footer Actions */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button onClick={onClose} className="btn btn-outline">
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRegister(event);
              }}
              className="btn btn-primary"
            >
              <Sparkles size={18} /> Register Now ({event.feeLabel})
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
