import React from 'react';
import { Trophy, Heart, Globe, ArrowUp } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0f172a', color: '#f8fafc', paddingTop: '4rem', paddingBottom: '2rem', borderTop: '1px solid #1e293b' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '2.5rem', marginBottom: '3.5rem' }} className="footer-grid">
          
          {/* Col 1: Branding */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}>
                <Trophy size={22} />
              </div>
              <div className="title-font" style={{ fontWeight: 800, fontSize: '1.3rem', color: '#ffffff' }}>
                HACKNOVA <span style={{ color: '#14b8a6' }}>2026</span>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              KLE Society's Degree College, Gangavathi — Department of Bachelor of Computer Applications (BCA) Independence Day Fest 2026.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <InstagramIcon size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FacebookIcon size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <YoutubeIcon size={18} />
              </a>
              <a href="https://klesociety.org" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1e293b', color: '#14b8a6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="title-font" style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <li><a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
              <li><a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>About Fest</a></li>
              <li><a href="#events" style={{ color: 'inherit', textDecoration: 'none' }}>Events List</a></li>
              <li><a href="#vouchers" style={{ color: 'inherit', textDecoration: 'none' }}>Vouchers Hub</a></li>
              <li><a href="#schedule" style={{ color: 'inherit', textDecoration: 'none' }}>Schedule</a></li>
            </ul>
          </div>

          {/* Col 3: Event Categories */}
          <div>
            <h4 className="title-font" style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
              Competitions
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <li>24-Hr Hackathon</li>
              <li>WebCraft UI/UX</li>
              <li>Bug Debugging</li>
              <li>Valorant & BGMI Esports</li>
              <li>Tech Quiz & Treasure Hunt</li>
            </ul>
          </div>

          {/* Col 4: PWA App & Back to Top */}
          <div>
            <h4 className="title-font" style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff', marginBottom: '1rem' }}>
              PWA Web App
            </h4>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '1rem' }}>
              Add to Home Screen on iOS and Android for offline schedule and ticket pass access.
            </p>
            
            <button
              onClick={scrollToTop}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', borderRadius: '12px', background: '#1e293b', color: '#ffffff', border: '1px solid #334155' }}
            >
              <ArrowUp size={16} /> Back to Top
            </button>
          </div>

        </div>

        {/* Bottom Copy Bar */}
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: '#64748b' }}>
          <div>
            © 2026 KLE Society's Degree College, BCA Department, Gangavathi. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Designed with <Heart size={14} className="text-red-500" fill="#ef4444" /> for HACKNOVA 2026
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
