import React, { useState, useEffect } from 'react';

export default function Countdown() {
  const targetDate = new Date('2027-01-26T08:30:00+05:30').getTime();
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <div style={{ margin: '1.5rem 0' }}>
      <div style={{
        fontSize: '0.85rem',
        fontWeight: 700,
        color: '#3b6647',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        marginBottom: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4a7c59', display: 'inline-block' }}></span>
        REPUBLIC DAY FEST COUNTDOWN • JAN 26, 2027
      </div>

      <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className="glass-card"
            style={{
              padding: '0.85rem 1.25rem',
              minWidth: '85px',
              textAlign: 'center',
              background: '#ffffff',
              border: '1px solid rgba(74, 124, 89, 0.25)',
              borderRadius: '16px',
              boxShadow: '0 4px 15px rgba(74, 124, 89, 0.06)'
            }}
          >
            <div className="title-font" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#4a7c59', lineHeight: 1 }}>
              {String(unit.value).padStart(2, '0')}
            </div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#5a6a7e', marginTop: '0.35rem', letterSpacing: '0.05em' }}>
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
