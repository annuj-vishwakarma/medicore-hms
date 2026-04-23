import { useState, useEffect } from 'react';
import { COLORS } from '../../theme';
import { NAV_ITEMS } from './Sidebar';
import { nowTime } from '../../utils/helpers';

export function Topbar({ active }) {
  const [time, setTime] = useState(nowTime());
  const activeNav = NAV_ITEMS.find((n) => n.id === active);

  useEffect(() => {
    const interval = setInterval(() => setTime(nowTime()), 30000);
    return () => clearInterval(interval);
  }, []);

  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <header style={{
      background: COLORS.navyMid,
      borderBottom: `1px solid ${COLORS.border}`,
      backdropFilter: 'blur(8px)',
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.15)',
    }}>
      <div>
        <div style={{
          fontSize: 19,
          fontWeight: 800,
          color: COLORS.textPrimary,
          letterSpacing: '-0.3px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}>
          <span style={{ fontSize: 22, display: 'flex', alignItems: 'center' }}>
            {activeNav?.icon}
          </span>
          {activeNav?.label}
        </div>
        <div style={{
          fontSize: 12,
          color: COLORS.textSecondary,
          marginTop: 4,
          fontWeight: 500,
        }}>
          City General Hospital · Bhopal
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* Date/Time */}
        <div style={{
          textAlign: 'right',
          padding: '8px 16px',
          background: COLORS.cardBg,
          borderRadius: 10,
          border: `1px solid ${COLORS.border}`,
        }}>
          <div style={{
            fontSize: 12,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}>
            {dateStr}
          </div>
          <div style={{
            fontSize: 11,
            color: COLORS.teal,
            marginTop: 3,
            fontWeight: 600,
          }}>
            {time}
          </div>
        </div>

        {/* Avatar */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${COLORS.teal}33, ${COLORS.purple}33)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            cursor: 'pointer',
            border: `1.5px solid ${COLORS.teal}44`,
            transition: 'all 0.2s ease',
            boxShadow: `0 0 12px ${COLORS.teal}22`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = COLORS.teal;
            e.currentTarget.style.boxShadow = `0 0 20px ${COLORS.teal}33`;
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = `${COLORS.teal}44`;
            e.currentTarget.style.boxShadow = `0 0 12px ${COLORS.teal}22`;
            e.currentTarget.style.transform = 'scale(1)';
          }}
          title="Admin User"
        >
          👤
        </div>
      </div>
    </header>
  );
}
