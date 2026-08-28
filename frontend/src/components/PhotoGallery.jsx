import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles, Image as ImageIcon } from 'lucide-react';

export default function PhotoGallery() {
  const galleryImages = [
    {
      url: "/images/hero.jpg",
      title: "HACKNOVA Grand Stage & Auditorium",
      subtitle: "KLE BCA Gangavathi Independence Day Tech Fest"
    },
    {
      url: "/images/gallery_code.jpg",
      title: "24-Hour Overnight Hackathon Arena",
      subtitle: "Students collaborating on innovative web & AI prototypes"
    },
    {
      url: "/images/gallery_gaming.jpg",
      title: "Esports & Gaming Championship",
      subtitle: "High-voltage Valorant & BGMI tournament showdown"
    },
    {
      url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
      title: "Campus Cultural & Freedom Celebration",
      subtitle: "Celebrating Independence Day with patriotic fervor"
    },
    {
      url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
      title: "Tech Quiz & WebCraft Workshops",
      subtitle: "Interactive learning sessions and competitive battles"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ marginBottom: '2.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ImageIcon className="w-5 h-5 text-teal-600" />
          <h3 className="title-font" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>
            Fest & Campus Gallery Highlights
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={prevSlide}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.4rem', borderRadius: '50%' }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="btn btn-secondary btn-sm"
            style={{ padding: '0.4rem', borderRadius: '50%' }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Main Carousel Display */}
      <div
        className="glass-card"
        style={{
          position: 'relative',
          height: '380px',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 12px 30px rgba(13, 148, 136, 0.12)'
        }}
      >
        <img
          src={galleryImages[currentIndex].url}
          alt={galleryImages[currentIndex].title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'all 0.5s ease'
          }}
        />

        {/* Gradient Overlay & Captions */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.2) 60%, transparent 100%)',
            padding: '2rem 1.75rem 1.25rem',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <span
              style={{
                background: 'rgba(20, 184, 166, 0.9)',
                color: '#ffffff',
                padding: '0.2rem 0.65rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              HACKNOVA Gallery #{currentIndex + 1}
            </span>
            <h4 className="title-font" style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.4rem', color: '#ffffff' }}>
              {galleryImages[currentIndex].title}
            </h4>
            <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
              {galleryImages[currentIndex].subtitle}
            </p>
          </div>

          <button
            onClick={() => setSelectedImage(galleryImages[currentIndex])}
            className="btn btn-secondary btn-sm"
            style={{ background: 'rgba(255, 255, 255, 0.25)', color: '#ffffff', backdropFilter: 'blur(8px)', border: 'none' }}
          >
            <Maximize2 size={16} /> Expand
          </button>
        </div>

        {/* Carousel Indicators */}
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.4rem' }}>
          {galleryImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: idx === currentIndex ? '#14b8a6' : 'rgba(255, 255, 255, 0.5)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div
            style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh', background: '#000000', borderRadius: '16px', overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.6)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '50%',
                padding: '0.5rem',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain' }}
            />
            <div style={{ padding: '1rem 1.5rem', background: '#0f172a', color: '#ffffff' }}>
              <h4 className="title-font" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                {selectedImage.title}
              </h4>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{selectedImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
