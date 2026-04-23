import { COLORS } from '../../theme';

export function Card({ children, style = {}, className = '' }) {
  return (
    <div
      className={className}
      style={{
        background: COLORS.cardBg,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 14,
        padding: 20,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.25), 0 0 1px rgba(6, 182, 212, 0.1)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = COLORS.border;
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.3), 0 0 2px rgba(6, 182, 212, 0.15)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = COLORS.border;
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.25), 0 0 1px rgba(6, 182, 212, 0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {children}
    </div>
  );
}

export function StatCard({ icon, label, value, sub, color }) {
  const c = color || COLORS.teal;
  return (
    <Card style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
      <div style={{
        width: 56, height: 56, borderRadius: 14,
        background: `linear-gradient(135deg, ${c}22, ${c}11)`,
        border: `1px solid ${c}33`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 26, flexShrink: 0,
        boxShadow: `inset 0 1px 2px rgba(0, 0, 0, 0.1), 0 0 12px ${c}11`,
      }}>
        {icon}
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{
          fontSize: 28,
          fontWeight: 800,
          color: COLORS.textPrimary,
          lineHeight: 1,
          letterSpacing: '-0.5px',
        }}>
          {value}
        </div>
        <div style={{
          fontSize: 12,
          color: COLORS.textSecondary,
          marginTop: 6,
          fontWeight: 500,
        }}>
          {label}
        </div>
        {sub && (
          <div style={{
            fontSize: 11,
            color: c,
            marginTop: 4,
            fontWeight: 600,
          }}>
            {sub}
          </div>
        )}
      </div>
    </Card>
  );
}
