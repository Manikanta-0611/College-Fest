import React, { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Share2, Check, X, ShieldCheck, Printer, Calendar, MapPin, Award } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function TicketModal({ ticketData, onClose }) {
  const ticketRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  if (!ticketData) return null;

  // Download Ticket as Image (PNG)
  const handleDownloadImage = async () => {
    if (!ticketRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `HACKNOVA_Ticket_${ticketData.ticketId}.png`;
      link.click();
    } catch (err) {
      console.error('Error generating image:', err);
    } finally {
      setDownloading(false);
    }
  };

  // Download Ticket as PDF
  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('portrait', 'mm', 'a4');
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 10, 15, imgWidth, imgHeight);
      pdf.save(`HACKNOVA_Pass_${ticketData.ticketId}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: '620px', padding: '1.75rem', background: '#ffffff', borderRadius: '24px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Action Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={22} className="text-emerald-700" />
            <h3 className="title-font" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2d3748' }}>
              Registration Verified Ticket
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', padding: '0.4rem', cursor: 'pointer', color: '#5a6a7e' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Printable & Capturable Ticket Node */}
        <div
          ref={ticketRef}
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f2f8f5 100%)',
            border: '2px solid #4a7c59',
            borderRadius: '20px',
            padding: '1.5rem',
            position: 'relative',
            boxShadow: '0 10px 30px rgba(74, 124, 89, 0.12)',
            overflow: 'hidden'
          }}
        >
          {/* Top Header Motif */}
          <div style={{ background: '#4a7c59', color: '#ffffff', margin: '-1.5rem -1.5rem 1.25rem', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div className="title-font" style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '0.03em' }}>
                HACKNOVA 2027 PASS
              </div>
              <div style={{ fontSize: '0.72rem', color: '#e2efe8', fontWeight: 600 }}>
                KLE GANGAVATHI BCA REPUBLIC DAY FEST
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', color: '#e2efe8', fontWeight: 700 }}>TICKET ID</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
                {ticketData.ticketId}
              </div>
            </div>
          </div>

          {/* Participant Info Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }} className="ticket-info-grid">
            <div>
              <div style={{ marginBottom: '0.75rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#5a6a7e', fontWeight: 700, textTransform: 'uppercase' }}>PARTICIPANT NAME</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#2d3748' }}>{ticketData.name}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#5a6a7e', fontWeight: 700 }}>COLLEGE</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>{ticketData.college}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#5a6a7e', fontWeight: 700 }}>DEPT / YEAR</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>{ticketData.department} ({ticketData.year})</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', color: '#5a6a7e', fontWeight: 700 }}>REGISTERED EVENTS</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                  {(Array.isArray(ticketData.selectedEvents) ? ticketData.selectedEvents : [ticketData.selectedEvents || 'HACKNOVA 2027 Event']).map((evtTitle, idx) => (
                    <span key={idx} style={{ background: '#e2efe8', color: '#3b6647', padding: '0.15rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                      {evtTitle}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ticket QR Code */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#ffffff', padding: '0.75rem', borderRadius: '14px', border: '1px solid #c3dec1' }}>
              <QRCodeSVG value={`HACKNOVA-2027:${ticketData.ticketId}:${ticketData.email}`} size={110} />
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#5a6a7e', marginTop: '0.35rem' }}>
                SCAN AT ENTRY
              </span>
            </div>
          </div>

          {/* Ticket Footer Info */}
          <div style={{ borderTop: '1.5px dashed #cbd5e1', paddingTop: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: '#5a6a7e' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Sparkles size={14} className="text-amber-500" />
              <span>KLE Society BCA Gangavathi</span>
            </div>
            <div style={{ fontWeight: 700, color: '#166534' }}>
              VERIFIED PASS
            </div>
          </div>

        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="btn btn-secondary"
            style={{ borderRadius: '14px' }}
          >
            <Download size={18} /> Save PNG Image
          </button>
          
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="btn btn-primary"
            style={{ borderRadius: '14px' }}
          >
            <Printer size={18} /> Download PDF Ticket
          </button>
        </div>

        <style>{`
          @media (max-width: 600px) {
            .ticket-info-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
