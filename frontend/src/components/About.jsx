import React from 'react';
import { Target, Flag, Code2, Award, Users2, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: "BCA Host Department", desc: "Organized by KLE Society's Degree College BCA Department, Gangavathi.", icon: Code2 },
    { title: "Republic Day Tech Spirit", desc: "Celebrating 78 Years of Indian Republic with cutting-edge tech innovations & unity.", icon: Flag },
    { title: "Skill & Innovation Arena", desc: "Platform for young techies to solve real-world problems and showcase creativity.", icon: Target },
    { title: "Prizes & Recognition", desc: "Cash prizes up to ₹50,000, trophies, certificates, and corporate vouchers.", icon: Award },
  ];

  return (
    <section id="about" className="section" style={{ background: 'transparent' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
          <span className="section-badge">About The Fest</span>
          <h2 className="section-heading title-font">
            HACKNOVA <span className="gradient-text">2027</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Empowering the next generation of computer applications students, developers, and tech visionaries through friendly competition and technological excellence.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} className="about-grid">
          
          {/* Left Column: Image Collage */}
          <div style={{ position: 'relative' }}>
            <div className="glass-card" style={{ padding: '0.75rem', borderRadius: '24px', overflow: 'hidden' }}>
              <img
                src="/images/hero.jpg"
                alt="KLE BCA Gangavathi Fest"
                style={{ width: '100%', height: '360px', objectFit: 'cover', borderRadius: '18px' }}
              />
            </div>
            
            <div
              className="glass-card about-badge-card"
              style={{
                position: 'absolute',
                bottom: '-1.5rem',
                right: '-1.5rem',
                padding: '1.25rem 1.75rem',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(58, 183, 177, 0.15)',
                color: '#1E7A75',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Users2 size={24} />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1E293B' }}>KLE Society</div>
                <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>Legacy of Educational Excellence</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div>
            <h3 className="title-font" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#1E293B', marginBottom: '1rem', lineHeight: 1.25 }}>
              Blending Technological Mastery with Republic Day Pride
            </h3>
            
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              HACKNOVA 2027 is the flagship annual state-level college fest hosted by the <strong>Department of Computer Applications (BCA)</strong> at <strong>KLE Society's Degree College, Gangavathi</strong>. Scheduled on the grand occasion of Republic Day 2027, the fest brings together over 1,500+ enthusiastic participants from colleges across Karnataka and neighbouring states.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="glass-card"
                    style={{
                      padding: '1.25rem',
                      borderRadius: '16px'
                    }}
                  >
                    <div style={{ color: '#3AB7B1', marginBottom: '0.5rem' }}>
                      <IconComponent size={22} />
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1E293B', marginBottom: '0.25rem' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.825rem', color: '#475569', lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 700, color: '#1E7A75' }}>
                <CheckCircle2 size={18} className="text-teal-600" /> Free WiFi & Labs
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 700, color: '#1E7A75' }}>
                <CheckCircle2 size={18} className="text-teal-600" /> Food Vouchers Included
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', fontWeight: 700, color: '#1E7A75' }}>
                <CheckCircle2 size={18} className="text-teal-600" /> Verified Certificates
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .about-badge-card { position: relative !important; right: 0 !important; bottom: 0 !important; margin-top: 1rem; }
        }
      `}</style>
    </section>
  );
}
