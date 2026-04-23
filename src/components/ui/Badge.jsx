import { COLORS, STATUS_COLOR_MAP } from '../../theme';

const COLOR_STYLES = {
  green:  { bg: COLORS.green,      text: COLORS.green },
  red:    { bg: COLORS.red,        text: COLORS.red },
  amber:  { bg: COLORS.amber,      text: COLORS.amber },
  teal:   { bg: COLORS.teal,       text: COLORS.teal },
  purple: { bg: COLORS.purple,     text: COLORS.purple },
  blue:   { bg: COLORS.blue,       text: COLORS.blue },
  gray:   { bg: COLORS.textMuted,  text: COLORS.textMuted },
};

export function Badge({ label, color = 'gray' }) {
  const { bg } = COLOR_STYLES[color] || COLOR_STYLES.gray;
  return (
    <span style={{
      background: `${bg}15`,
      color: bg,
      border: `1px solid ${bg}44`,
      borderRadius: 24,
      padding: '5px 12px',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 0.4,
      whiteSpace: 'nowrap',
      display: 'inline-block',
      transition: 'all 0.2s ease',
      boxShadow: `0 0 8px ${bg}11`,
    }}>
      {label}
    </span>
  );
}

export function StatusBadge({ status }) {
  const color = STATUS_COLOR_MAP[status] || 'gray';
  return <Badge label={status} color={color} />;
}
