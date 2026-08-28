import React, { useState, useEffect } from 'react';
import { Sparkles, Download, Menu, X, Trophy, ShieldCheck } from 'lucide-react';
import { hapticLight, hapticMedium } from '../utils/haptics';

export default function Navbar({ onOpenRegister, onOpenAdmin, deferredPrompt, installApp }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Events', href: '#events', id: 'events' },
    { name: 'Vouchers', href: '#vouchers', id: 'vouchers' },
    { name: 'Schedule', href: '#schedule', id: 'schedule' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {deferredPrompt && (
        <div className="pwa-install-bar">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Install HACKNOVA 2027 App on your home screen for fast offline access!</span>
          </div>
          <button
            onClick={() => {
              hapticMedium();
              installApp();
            }}
            className="btn btn-sm btn-secondary"
            style={{ padding: '0.25rem 0.75rem' }}
          >
            <Download className="w-3.5 h-3.5" /> Install PWA
          </button>
        </div>
      )}

      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: isScrolled
            ? 'rgba(255, 255, 255, 0.88)'
            : 'rgba(255, 255, 255, 0.65)',
          backdropFilter: isScrolled ? 'blur(30px) saturate(190%)' : 'blur(24px) saturate(170%)',
          WebkitBackdropFilter: isScrolled ? 'blur(30px) saturate(190%)' : 'blur(24px) saturate(170%)',
          borderBottom: '1px solid rgba(58, 183, 177, 0.25)',
          boxShadow: isScrolled ? '0 10px 30px rgba(30, 122, 117, 0.12)' : '0 4px 20px rgba(0,0,0,0.03)',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className="glass-navbar-header"
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: isScrolled ? '58px' : '74px',
            transition: 'height 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* Logo Branding */}
          <a
            href="#home"
            onClick={hapticLight}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}
          >
            <div style={{
              width: isScrolled ? '36px' : '42px',
              height: isScrolled ? '36px' : '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3AB7B1 0%, #1E7A75 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(58, 183, 177, 0.4)',
              transition: 'all 0.3s ease'
            }}>
              <Trophy size={isScrolled ? 20 : 24} />
            </div>
            <div>
              <div className="title-font" style={{ fontWeight: 800, fontSize: isScrolled ? '1.15rem' : '1.25rem', color: '#1E293B', letterSpacing: '-0.02em', lineHeight: 1.1, transition: 'all 0.3s ease' }}>
                HACKNOVA <span style={{ color: '#3AB7B1' }}>2027</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 600, letterSpacing: '0.02em' }}>
                KLE BCA GANGAVATHI
              </div>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }} className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    hapticLight();
                    setActiveSection(link.id);
                  }}
                  className="nav-item-link"
                  style={{
                    position: 'relative',
                    color: isActive ? '#1E7A75' : '#475569',
                    textDecoration: 'none',
                    fontWeight: isActive ? 800 : 600,
                    fontSize: '0.95rem',
                    padding: '0.5rem 1.1rem',
                    borderRadius: '9999px',
                    transition: 'all 0.25s ease',
                    zIndex: 2
                  }}
                >
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: '9999px',
                        background: 'linear-gradient(135deg, rgba(58, 183, 177, 0.2) 0%, rgba(255, 107, 74, 0.2) 100%)',
                        border: '1px solid rgba(58, 183, 177, 0.45)',
                        boxShadow: '0 4px 14px rgba(58, 183, 177, 0.15)',
                        zIndex: -1,
                        animation: 'pillMorph 0.3s ease-out forwards'
                      }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}

            {/* Admin Live Registrations Inspector Button */}
            <button
              onClick={() => {
                hapticMedium();
                onOpenAdmin();
              }}
              className="btn btn-secondary btn-sm"
              title="Inspect Live Supabase Registrations"
              style={{ borderRadius: '9999px', padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
            >
              <ShieldCheck size={16} className="text-teal-600" /> Live Data
            </button>

            {/* Navbar CTA "Register Now" Button */}
            <button
              onClick={() => {
                hapticMedium();
                onOpenRegister(null);
              }}
              className="btn btn-primary btn-sm"
              style={{
                borderRadius: '9999px',
                padding: '0.55rem 1.4rem',
                marginLeft: '0.5rem',
                background: 'linear-gradient(135deg, #FF6B4A 0%, #e05537 100%)',
                boxShadow: '0 4px 18px rgba(255, 107, 74, 0.4)',
                animation: 'ctaGlowPulse 2.5s infinite ease-in-out'
              }}
            >
              <Sparkles size={16} /> Register Now
            </button>

            {deferredPrompt && (
              <button
                onClick={() => {
                  hapticMedium();
                  installApp();
                }}
                className="btn btn-secondary btn-sm"
                title="Install App"
                style={{ borderRadius: '9999px', padding: '0.45rem', marginLeft: '0.25rem' }}
              >
                <Download size={18} />
              </button>
            )}
          </nav>

          {/* Mobile Morphing Hamburger Icon */}
          <button
            className="mobile-menu-btn"
            onClick={() => {
              hapticMedium();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '12px',
              cursor: 'pointer',
              color: '#1E293B',
              padding: '0.5rem',
              transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
          >
            <div style={{ transform: mobileMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: '58px',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(35px) saturate(200%)',
              WebkitBackdropFilter: 'blur(35px) saturate(200%)',
              padding: '2rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
              zIndex: 99,
              animation: 'glassFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
          >
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  hapticLight();
                  setMobileMenuOpen(false);
                  setActiveSection(link.id);
                }}
                style={{
                  color: activeSection === link.id ? '#1E7A75' : '#1E293B',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '16px',
                  background: activeSection === link.id ? 'rgba(58, 183, 177, 0.15)' : 'rgba(255, 255, 255, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.6)',
                  animation: `cascadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                  animationDelay: `${idx * 0.07}s`,
                  opacity: 0,
                  transform: 'translateY(15px)'
                }}
              >
                {link.name}
              </a>
            ))}
            
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <button
                onClick={() => {
                  hapticMedium();
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="btn btn-secondary btn-lg"
                style={{ width: '100%', borderRadius: '9999px' }}
              >
                <ShieldCheck size={20} /> Inspect Live Data
              </button>

              <button
                onClick={() => {
                  hapticMedium();
                  setMobileMenuOpen(false);
                  onOpenRegister(null);
                }}
                className="btn btn-primary btn-lg"
                style={{ width: '100%', borderRadius: '9999px' }}
              >
                <Sparkles size={20} /> Register Now
              </button>
            </div>
          </div>
        )}
      </header>

      <style>{`
        .nav-item-link:hover {
          transform: scale(1.06);
          color: #1E7A75 !important;
          text-shadow: 0 0 10px rgba(58, 183, 177, 0.3);
        }

        @keyframes pillMorph {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes ctaGlowPulse {
          0%, 100% { box-shadow: 0 4px 18px rgba(255, 107, 74, 0.4); }
          50% { box-shadow: 0 6px 28px rgba(255, 107, 74, 0.7); transform: scale(1.02); }
        }

        @keyframes glassFadeIn {
          from { opacity: 0; backdrop-filter: blur(10px); }
          to { opacity: 1; backdrop-filter: blur(35px); }
        }

        @keyframes cascadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 901px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
