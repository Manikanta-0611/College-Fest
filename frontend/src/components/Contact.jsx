import React from 'react';
import { Phone, Mail, MapPin, User, Users, Globe, ExternalLink } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';

export default function Contact() {
  const committee = [
    {
      role: 'Staff Convenor & HOD',
      name: 'Prof. Ramesh K.',
      dept: 'Head of BCA Department',
      phone: '+91 94481 12345',
      email: 'hod.bca@klegangavathi.edu.in'
    },
    {
      role: 'Staff Coordinator',
      name: 'Prof. Sangeeta M.',
      dept: 'Assistant Professor, BCA',
      phone: '+91 98862 67890',
      email: 'sangeeta.m@klegangavathi.edu.in'
    },
    {
      role: 'Student President',
      name: 'Prajwal Kulkarni',
      dept: 'Final Year BCA',
      phone: '+91 81234 56789',
      email: 'prajwal.bca2026@gmail.com'
    },
    {
      role: 'Event Lead Coordinator',
      name: 'Ananya Patil',
      dept: 'Final Year BCA',
      phone: '+91 99012 34567',
      email: 'ananya.hacknova@gmail.com'
    }
  ];

  return (
    <section id="contact" className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-heading title-font">
            Organizing <span className="gradient-text">Committee & Venue</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have questions about registrations, event rules, or sponsorship? Reach out directly to our faculty convenors & student coordinators.
          </p>
        </div>

        {/* Committee Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {committee.map((person, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                borderRadius: '20px',
                padding: '1.5rem',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.03)'
              }}
            >
              <span style={{
                background: '#ccfbf1',
                color: '#0f766e',
                padding: '0.2rem 0.65rem',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: 700,
                display: 'inline-block',
                marginBottom: '0.75rem'
              }}>
                {person.role}
              </span>

              <h3 className="title-font" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.15rem' }}>
                {person.name}
              </h3>
              
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600, marginBottom: '1rem' }}>
                {person.dept}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                <a href={`tel:${person.phone}`} style={{ color: '#0d9488', textDecoration: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={15} /> {person.phone}
                </a>
                <a href={`mailto:${person.email}`} style={{ color: '#475569', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', wordBreak: 'break-all' }}>
                  <Mail size={15} /> {person.email}
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Address & Map Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'center' }} className="contact-map-grid">
          
          <div>
            <span className="section-badge">College Location</span>
            <h3 className="title-font" style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
              KLE Society's Degree College
            </h3>
            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Department of Bachelor of Computer Applications (BCA)<br />
              KLE College Campus, Near Bus Stand Road,<br />
              Gangavathi - 583227, Koppal District, Karnataka, India.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#0f172a', fontWeight: 600 }}>
                <MapPin className="text-teal-600" size={20} /> Landmark: Opposite Gangavathi New KSRTC Bus Stand
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#0f172a', fontWeight: 600 }}>
                <Mail className="text-teal-600" size={20} /> Email: bca.gangavathi@klegangavathi.edu.in
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#0f172a', fontWeight: 600 }}>
                <Globe className="text-teal-600" size={20} /> Website: www.klegangavathi.edu.in
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=KLE+College+Gangavathi"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
              style={{ borderRadius: '12px' }}
            >
              <ExternalLink size={16} /> Open in Google Maps
            </a>
          </div>

          {/* Interactive Map Embed Frame */}
          <div
            className="glass-card"
            style={{ borderRadius: '24px', overflow: 'hidden', height: '320px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}
          >
            <iframe
              title="KLE Gangavathi Campus Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.7592473489!2d76.5312!3d15.4344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb77e163456789%3A0x123456789abcdef!2sGangavathi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-map-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
