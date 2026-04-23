export const COLORS = {
  // Primary backgrounds
  navy: '#0F1419',
  navyMid: '#1A1F2E',
  navyLight: '#252D3D',
  
  // Accent colors
  teal: '#06B6D4',
  tealDim: '#0891B2',
  tealLight: '#06EEE8',
  
  // Status colors
  amber: '#F59E0B',
  red: '#EF4444',
  redLight: '#FC5555',
  green: '#10B981',
  greenLight: '#34D399',
  purple: '#A78BFA',
  blue: '#3B82F6',
  cyan: '#06B6D4',
  
  // Text colors
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textTertiary: '#475569',
  
  // UI elements
  border: '#334155',
  borderLight: '#475569',
  cardBg: '#1E293B',
  cardBgHover: '#293548',
  inputBg: '#0F172A',
  inputBorder: '#334155',
  overlayBg: 'rgba(15, 20, 25, 0.85)',
  
  // Gradients
  gradientTeal: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
  gradientPurple: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
  gradientRed: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
};

export const STATUS_COLOR_MAP = {
  Available: 'green',
  Confirmed: 'teal',
  Waiting: 'amber',
  Completed: 'purple',
  Cancelled: 'red',
  'On Leave': 'red',
  Occupied: 'red',
  Active: 'green',
  Inactive: 'gray',
  Paid: 'green',
  Pending: 'amber',
  'Out of Stock': 'red',
  'Low Stock': 'amber',
  Normal: 'green',
};

export const WARD_COLORS = {
  General: COLORS.teal,
  ICU: COLORS.red,
  Pediatric: COLORS.purple,
  Private: COLORS.amber,
};
