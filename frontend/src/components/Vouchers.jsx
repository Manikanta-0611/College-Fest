import React, { useState } from 'react';
import { vouchersData } from '../data/vouchersData';
import { Gift, Copy, Check, QrCode, Tag, Sparkles, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function Vouchers({ onOpenRegister }) {
  const [copiedId, setCopiedId] = useState(null);
  const [qrVoucher, setQrVoucher] = useState(null);

  const handleCopy = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="vouchers" className="section" style={{ background: 'linear-gradient(180deg, #f0fdfa 0%, #ffffff 100%)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
          <span className="section-badge">Exclusive Attendee Vouchers</span>
          <h2 className="section-heading title-font">
            Fest Vouchers & <span className="gradient-text">Partner Perks</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            All registered participants of HACKNOVA 2026 receive complimentary vouchers for food, gaming lounge access, course discounts, and merchandise!
          </p>
        </div>

        {/* Vouchers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
          {vouchersData.map((vch) => (
            <div
              key={vch.id}
              className="glass-card"
              style={{
                borderRadius: '24px',
                padding: '1.75rem',
                background: '#ffffff',
                border: '1.5px dashed rgba(20, 184, 166, 0.4)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 8px 25px rgba(13, 148, 136, 0.06)'
              }}
            >
              {/* Badge Tag */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{
                    background: '#ccfbf1',
                    color: '#0f766e',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    {vch.tag}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                    Expires: {vch.expiry}
                  </span>
                </div>

                <div className="title-font" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#0d9488', margin: '0.2rem 0 0.4rem' }}>
                  {vch.discount}
                </div>

                <h3 className="title-font" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem' }}>
                  {vch.title}
                </h3>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '0.75rem' }}>
                  Sponsored by {vch.sponsor}
                </div>

                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                  {vch.desc}
                </p>
              </div>

              {/* Coupon Code Action Box */}
              <div>
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '0.65rem 0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>COUPON CODE</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', fontFamily: 'monospace' }}>{vch.code}</div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      onClick={() => handleCopy(vch.id, vch.code)}
                      className="btn btn-secondary btn-sm"
                      title="Copy Code"
                      style={{ padding: '0.4rem 0.65rem', borderRadius: '8px' }}
                    >
                      {copiedId === vch.id ? <Check size={16} className="text-teal-600" /> : <Copy size={16} />}
                    </button>
                    <button
                      onClick={() => setQrVoucher(vch)}
                      className="btn btn-secondary btn-sm"
                      title="View QR Code"
                      style={{ padding: '0.4rem 0.65rem', borderRadius: '8px' }}
                    >
                      <QrCode size={16} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onOpenRegister(null)}
                  className="btn btn-outline btn-sm"
                  style={{ width: '100%', borderRadius: '12px' }}
                >
                  <Sparkles size={14} /> Register to Unlock Vouchers
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* QR Voucher Modal */}
      {qrVoucher && (
        <div className="modal-overlay" onClick={() => setQrVoucher(null)}>
          <div
            className="modal-content"
            style={{ padding: '2rem', textAlign: 'center', maxWidth: '420px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQrVoucher(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={20} />
            </button>

            <Gift size={36} className="text-teal-600" style={{ margin: '0 auto 0.5rem' }} />
            <h3 className="title-font" style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
              {qrVoucher.title}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem' }}>
              Show this QR code at the sponsor counter during HACKNOVA 2026.
            </p>

            <div style={{ background: '#ffffff', padding: '1.25rem', borderRadius: '16px', display: 'inline-block', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(0,0,0,0.06)', marginBottom: '1rem' }}>
              <QRCodeSVG value={`HACKNOVA-VOUCHER:${qrVoucher.code}`} size={180} />
            </div>

            <div style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: '#0d9488' }}>
              {qrVoucher.code}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
