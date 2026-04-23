import { useEffect } from 'react';
import { COLORS } from '../../theme';

export function Modal({ title, children, onClose, maxWidth = 580 }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16,
        backdropFilter: 'blur(6px)',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: COLORS.navyMid,
        border: `1.5px solid ${COLORS.border}`,
        borderRadius: 18,
        width: '100%',
        maxWidth,
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: 32,
        animation: 'modalIn 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 1px rgba(6, 182, 212, 0.1)',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}>
          <h3 style={{
            margin: 0,
            fontSize: 20,
            fontWeight: 800,
            color: COLORS.textPrimary,
            letterSpacing: '-0.3px',
          }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: COLORS.cardBgHover,
              border: `1px solid ${COLORS.border}`,
              color: COLORS.textSecondary,
              fontSize: 18,
              cursor: 'pointer',
              lineHeight: 1,
              padding: '6px 10px',
              borderRadius: 8,
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 36,
              minHeight: 36,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = COLORS.navyLight;
              e.currentTarget.style.color = COLORS.teal;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = COLORS.cardBgHover;
              e.currentTarget.style.color = COLORS.textSecondary;
            }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
      `}</style>
    </div>
  );
}
