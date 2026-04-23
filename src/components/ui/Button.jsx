import { COLORS } from '../../theme';

const VARIANT_STYLES = {
  primary: {
    background: COLORS.teal,
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 6px rgba(6, 182, 212, 0.2)',
  },
  danger: {
    background: COLORS.red,
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 6px rgba(239, 68, 68, 0.2)',
  },
  ghost: {
    background: 'transparent',
    color: COLORS.textSecondary,
    border: `1px solid ${COLORS.border}`,
    boxShadow: 'none',
  },
  amber: {
    background: COLORS.amber,
    color: '#000',
    border: 'none',
    boxShadow: '0 4px 6px rgba(245, 158, 11, 0.2)',
  },
  success: {
    background: COLORS.green,
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 6px rgba(16, 185, 129, 0.2)',
  },
  secondary: {
    background: COLORS.cardBgHover,
    color: COLORS.textPrimary,
    border: `1px solid ${COLORS.border}`,
    boxShadow: 'none',
  },
};

export function Button({
  children,
  onClick,
  variant = 'primary',
  style = {},
  disabled = false,
  type = 'button',
}) {
  const base = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...base,
        borderRadius: 10,
        padding: '10px 20px',
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        ...style,
      }}
      onMouseEnter={e => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = base.boxShadow.replace('rgba', 'rgba').replace('0.2)', '0.35)');
        }
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = base.boxShadow;
      }}
    >
      {children}
    </button>
  );
}
