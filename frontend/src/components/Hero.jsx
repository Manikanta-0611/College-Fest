import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Users, Trophy, Gift, Globe, Zap } from 'lucide-react';
import Countdown from './Countdown';
import PhotoGallery from './PhotoGallery';
import { eventsData } from '../data/eventsData';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';

export default function Hero({ onOpenRegister, onSelectEvent }) {
  const featuredEvents = eventsData.filter((e) => e.featured).slice(0, 3);

  const stats = [
    { label: 'Expected Participants', value: '1,500+', icon: Users },
    { label: 'Technical & Non-Tech Events', value: '15+ Events', icon: Trophy },
    { label: 'Prize Pool & Trophies', value: '₹50,000+', icon: Sparkles },
    { label: 'Exclusive Vouchers', value: '10+ Partner Perks', icon: Gift },
  ];

  return (
    <section id="home" className="section" style={{ paddingTop: '2.5rem', overflow: 'hidden' }}>
      
      {/* Soft Pastel Sage Ambient Orbs */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(74, 124, 89, 0.12) 0%, rgba(74, 124, 89, 0) 70%)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '5%',
        left: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107, 156, 122, 0.08) 0%, rgba(107, 156, 122, 0) 70%)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />

      <div className="container">
        
        {/* Main Hero Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', marginBottom: '4rem' }} className="hero-grid">
          
          <div>
            {/* Fest Badge */}
            <div className="section-badge" style={{ animation: 'pulseSlow 3s infinite ease-in-out' }}>
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              KLE BCA Gangavathi • Republic Day Fest 2027
            </div>

            {/* Title */}
            <h1 className="title-font" style={{ fontSize: 'clamp(2.1rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, color: '#2d3748', marginBottom: '1rem' }}>
              HACKNOVA <span className="gradient-text">2027</span>
            </h1>

            <p style={{ fontSize: '1.2rem', color: '#5a6a7e', fontWeight: 500, lineHeight: 1.65, marginBottom: '1.5rem' }}>
              Unleash innovation, celebrate Republic Day 2027, and code the future! Join Karnataka's premier BCA tech fest featuring high-octane 24-hr hackathons, UI sprints, gaming arenas, tech quizzes, and exclusive vouchers.
            </p>

            {/* Event Info Pills */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem', fontSize: '0.95rem', fontWeight: 600, color: '#3b6647' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#e2efe8', padding: '0.4rem 0.9rem', borderRadius: '10px' }}>
                📅 January 25 & 26, 2027
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: '#f2f8f5', padding: '0.4rem 0.9rem', borderRadius: '10px', border: '1px solid #c3dec1' }}>
                📍 KLE BCA Campus, Gangavathi
              </div>
            </div>

            {/* Countdown */}
            <Countdown />

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <button
                onClick={() => onOpenRegister(null)}
                className="btn btn-primary btn-lg"
                style={{ borderRadius: '16px', boxShadow: '0 10px 25px rgba(74, 124, 89, 0.3)' }}
              >
                <Sparkles size={20} /> Register Now <ArrowRight size={18} />
              </button>
              
              <a
                href="#events"
                className="btn btn-secondary btn-lg"
                style={{ borderRadius: '16px' }}
              >
                Explore Events
              </a>
            </div>
          </div>

          {/* Hero Right Column: Photo Gallery Carousel */}
          <div>
            <PhotoGallery />
          </div>
        </div>

        {/* Key Stats Counter Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.75rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  borderRadius: '20px',
                  background: '#ffffff',
                  boxShadow: '0 8px 25px rgba(74, 124, 89, 0.06)'
                }}
              >
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #e2efe8 0%, #c3dec1 100%)',
                  color: '#3b6647',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconComp size={26} />
                </div>
                <div>
                  <div className="title-font" style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2d3748', lineHeight: 1 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#5a6a7e', fontWeight: 600, marginTop: '0.2rem' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Events Quick Preview List */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-badge">Top Highlight Events</span>
              <h2 className="title-font" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#2d3748' }}>
                Featured Competitions
              </h2>
            </div>
            <a href="#events" className="btn btn-outline btn-sm" style={{ borderRadius: '12px' }}>
              View All 15+ Events <ArrowRight size={16} />
            </a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {featuredEvents.map((evt) => (
              <div
                key={evt.id}
                className="glass-card"
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ position: 'relative', height: '160px' }}>
                  <img src={evt.banner} alt={evt.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: '#4a7c59',
                    color: '#ffffff',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    Prize: {evt.prize}
                  </span>
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3b6647', textTransform: 'uppercase' }}>
                    {evt.category} • {evt.teamSize}
                  </span>
                  <h3 className="title-font" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#2d3748', margin: '0.3rem 0 0.5rem' }}>
                    {evt.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#5a6a7e', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {evt.shortDesc}
                  </p>
                  <button
                    onClick={() => onOpenRegister(evt)}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', borderRadius: '12px' }}
                  >
                    <Zap size={16} /> Quick Register ({evt.feeLabel})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Callout Banner */}
        <div
          className="glass-card"
          style={{
            background: 'linear-gradient(135deg, #4a7c59 0%, #3b6647 100%)',
            color: '#ffffff',
            padding: '2.5rem 2rem',
            borderRadius: '24px',
            textAlign: 'center',
            marginBottom: '3.5rem',
            boxShadow: '0 15px 35px rgba(74, 124, 89, 0.22)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', margin: '0 auto' }}>
            <h3 className="title-font" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.75rem', color: '#ffffff' }}>
              Are You Ready to Showcase Your Talent at HACKNOVA 2027?
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#e2efe8', marginBottom: '1.75rem', lineHeight: 1.6 }}>
              Whether you are a coding genius, UI/UX creator, gamer, or trivia master — KLE BCA Gangavathi welcomes you to be part of Karnataka’s grandest Republic Day college tech fest!
            </p>
            <button
              onClick={() => onOpenRegister(null)}
              className="btn"
              style={{
                background: '#ffffff',
                color: '#3b6647',
                borderRadius: '16px',
                fontWeight: 700,
                fontSize: '1.05rem',
                padding: '0.9rem 2.25rem',
                boxShadow: '0 8px 20px rgba(0,0,0,0.12)'
              }}
            >
              <Sparkles size={20} /> Claim Your Ticket & Vouchers
            </button>
          </div>
        </div>

        {/* "Follow Us" Social Links Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', background: '#ffffff', padding: '1.25rem 2rem', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontWeight: 700, color: '#2d3748', fontSize: '0.95rem' }}>Follow KLE BCA Gangavathi:</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginLeft: 'auto' }}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ gap: '0.5rem', borderRadius: '10px' }}>
              <InstagramIcon size={16} /> Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ gap: '0.5rem', borderRadius: '10px' }}>
              <FacebookIcon size={16} /> Facebook
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ gap: '0.5rem', borderRadius: '10px' }}>
              <YoutubeIcon size={16} /> YouTube
            </a>
            <a href="https://klesociety.org" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ gap: '0.5rem', borderRadius: '10px' }}>
              <Globe size={16} /> Official Website
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
