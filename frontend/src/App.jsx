import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Vouchers from './components/Vouchers';
import Schedule from './components/Schedule';
import Register from './components/Register';
import Contact from './components/Contact';
import Footer from './components/Footer';

const AdminModal = lazy(() => import('./components/AdminModal'));

export default function App() {
  const [preSelectedEvent, setPreSelectedEvent] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showAdminModal, setShowAdminModal] = useState(false);

  // PWA Install Prompt Listener
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const installApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleOpenRegister = (eventToRegister = null) => {
    setPreSelectedEvent(eventToRegister);
    const registerSection = document.getElementById('register');
    if (registerSection) {
      registerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'transparent' }}>
      <Navbar
        onOpenRegister={handleOpenRegister}
        onOpenAdmin={() => setShowAdminModal(true)}
        deferredPrompt={deferredPrompt}
        installApp={installApp}
      />

      <main style={{ flexGrow: 1 }}>
        <Hero
          onOpenRegister={handleOpenRegister}
          onSelectEvent={handleOpenRegister}
        />

        <About />

        <Events onRegister={handleOpenRegister} />

        <Vouchers onOpenRegister={handleOpenRegister} />

        <Schedule />

        <Register
          preSelectedEvent={preSelectedEvent}
          onCloseModal={() => setPreSelectedEvent(null)}
        />

        <Contact />
      </main>

      <Footer onOpenAdmin={() => setShowAdminModal(true)} />

      {/* Live Admin Registrations Inspector Modal (Lazy Loaded) */}
      {showAdminModal && (
        <Suspense fallback={null}>
          <AdminModal onClose={() => setShowAdminModal(false)} />
        </Suspense>
      )}
    </div>
  );
}
