import React, { useState } from 'react';
import { scheduleData } from '../data/scheduleData';
import { Calendar, Clock, MapPin, UserCheck, Flag, Sparkles } from 'lucide-react';

export default function Schedule() {
  const [activeDay, setActiveDay] = useState('Day 1');

  const currentSchedule = scheduleData.find((s) => s.day === activeDay);

  return (
    <section id="schedule" className="section" style={{ background: '#f8fafc' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem' }}>
          <span className="section-badge">Schedule & Timeline</span>
          <h2 className="section-heading title-font">
            Fest Day-Wise <span className="gradient-text">Timeline</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Plan your HACKNOVA 2026 experience across 2 action-packed days of hackathons, workshops, esports, and valedictory.
          </p>

          {/* Day Tabs */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            {scheduleData.map((sched) => (
              <button
                key={sched.day}
                onClick={() => setActiveDay(sched.day)}
                className={`btn ${activeDay === sched.day ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  borderRadius: '16px',
                  padding: '0.75rem 1.75rem',
                  fontSize: '1rem'
                }}
              >
                <Calendar size={18} /> {sched.day} ({sched.date})
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Event List */}
        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative' }}>
          
          {/* Vertical Line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '24px',
              width: '3px',
              background: 'linear-gradient(to bottom, #0d9488 0%, #14b8a6 50%, #e2e8f0 100%)',
              zIndex: 1
            }}
            className="timeline-vertical-line"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {currentSchedule?.events.map((evt, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  marginLeft: '3.5rem',
                  padding: '1.5rem',
                  borderRadius: '20px',
                  background: '#ffffff',
                  position: 'relative',
                  border: '1px solid rgba(20, 184, 166, 0.15)',
                  boxShadow: '0 6px 20px rgba(13, 148, 136, 0.05)'
                }}
              >
                {/* Timeline Dot Indicator */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-3.5rem',
                    top: '1.75rem',
                    transform: 'translateX(-50%)',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: '#0d9488',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 4px rgba(13, 148, 136, 0.2)',
                    zIndex: 2
                  }}
                  className="timeline-dot"
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 800, color: '#0d9488' }}>
                    <Clock size={16} /> {evt.time}
                  </div>
                  <span
                    style={{
                      background: evt.type === 'Technical' ? '#ccfbf1' : evt.type === 'Ceremony' ? '#fef3c7' : '#e0f2fe',
                      color: evt.type === 'Technical' ? '#0f766e' : evt.type === 'Ceremony' ? '#92400e' : '#0369a1',
                      padding: '0.2rem 0.65rem',
                      borderRadius: '8px',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                  >
                    {evt.type}
                  </span>
                </div>

                <h3 className="title-font" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
                  {evt.title}
                </h3>

                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <MapPin size={15} className="text-teal-600" /> {evt.venue}
                  </div>
                  {evt.speaker && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <UserCheck size={15} className="text-teal-600" /> {evt.speaker}
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .timeline-vertical-line { left: 14px !important; }
          .timeline-dot { left: -2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
