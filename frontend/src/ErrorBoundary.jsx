import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught React Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: 'sans-serif',
          background: '#f8fafc',
          color: '#1e293b'
        }}>
          <div style={{
            background: '#ffffff',
            padding: '2.5rem',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
            maxWidth: '500px',
            width: '100%'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#e53e3e', marginBottom: '0.75rem' }}>
              Something went wrong
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '1.5rem' }}>
              {this.state.error?.message || 'An unexpected error occurred while loading the page.'}
            </p>
            <button
              onClick={() => {
                if (window.caches) {
                  caches.keys().then(keys => keys.forEach(key => caches.delete(key)));
                }
                window.location.reload();
              }}
              style={{
                background: '#3AB7B1',
                color: '#ffffff',
                border: 'none',
                padding: '0.85rem 1.75rem',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(58,183,177,0.4)'
              }}
            >
              Reload & Clear Cache
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
