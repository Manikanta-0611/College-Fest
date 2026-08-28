import React, { useState } from 'react';
import { eventsData } from '../data/eventsData';
import EventModal from './EventModal';
import { Trophy, FileText, Sparkles, Filter, Users, MapPin, Clock } from 'lucide-react';
import { hapticLight, hapticMedium } from '../utils/haptics';

export default function Events({ onRegister }) {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const categories = ['All', 'Technical', 'Non-Technical', 'Workshops'];

  const filteredEvents = activeTab === 'All'
    ? eventsData
    : eventsData.filter((e) => e.category === activeTab);

  const getCategoryClass = (category) => {
    if (category === 'Technical') return 'category-technical';
    if (category === 'Non-Technical') return 'category-non-technical';
    return 'category-workshops';
  };

  return (
    <section id="events" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem' }}>
          <span className="section-badge">Events & Competitions</span>
          <h2 className="section-heading title-font">
            HACKNOVA <span className="gradient-text">Event Arena</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Choose from technical hackathons, UI design sprints, esports battles, quizzes, and workshops. Register single or multiple events!
          </p>

          {/* Filter Category Tabs */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  hapticLight();
                  setActiveTab(cat);
                }}
                className={`btn btn-sm ${activeTab === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{
                  borderRadius: '9999px',
                  padding: '0.55rem 1.4rem',
                  fontSize: '0.9rem'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className={`glass-card ${getCategoryClass(evt.category)}`}
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              {/* Image & Category Pill */}
              <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
                <img
                  src={evt.banner}
                  alt={evt.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                />
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(30, 41, 59, 0.7) 0%, transparent 60%)' }} />
                
                <span
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    background: evt.category === 'Technical' ? '#3AB7B1' : evt.category === 'Non-Technical' ? '#FF6B4A' : '#8b5cf6',
                    color: '#ffffff',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                >
                  {evt.category}
                </span>

                <span
                  style={{
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1rem',
                    background: 'rgba(255, 255, 255, 0.95)',
                    color: '#1E7A75',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '12px',
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                >
                  Prize: {evt.prize}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 className="title-font" style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1E293B', marginBottom: '0.5rem', lineHeight: 1.25 }}>
                  {evt.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.5, marginBottom: '1.25rem', flexGrow: 1 }}>
                  {evt.shortDesc}
                </p>

                {/* Event Details Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.45)', backdropFilter: 'blur(8px)', padding: '0.75rem', borderRadius: '14px', fontSize: '0.8rem', color: '#334155' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                    <Users size={14} className="text-teal-600" /> {evt.teamSize}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                    <Clock size={14} className="text-teal-600" /> {evt.time}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, gridColumn: 'span 2' }}>
                    <MapPin size={14} className="text-teal-600" /> {evt.venue}
                  </div>
                </div>

                {/* Card Actions */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '0.75rem' }}>
                  <button
                    onClick={() => {
                      hapticMedium();
                      setSelectedEvent(evt);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ borderRadius: '9999px', padding: '0.65rem' }}
                  >
                    <FileText size={16} /> Rules & Info
                  </button>

                  <button
                    onClick={() => {
                      hapticMedium();
                      onRegister(evt);
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ borderRadius: '9999px', padding: '0.65rem' }}
                  >
                    <Sparkles size={16} /> Register ({evt.feeLabel})
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Rules Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onRegister={onRegister}
        />
      )}
    </section>
  );
}
