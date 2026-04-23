import { COLORS } from '../../theme';

export const NAV_ITEMS = [
  { id: 'dashboard',     label: 'Dashboard',     icon: '📊' },
  { id: 'patients',      label: 'Patients',       icon: '🧑‍⚕️' },
  { id: 'doctors',       label: 'Doctors',        icon: '👨‍⚕️' },
  { id: 'appointments',  label: 'Appointments',   icon: '📅' },
  { id: 'beds',          label: 'Bed Management', icon: '🛏️' },
  { id: 'prescriptions', label: 'Prescriptions',  icon: '💊' },
  { id: 'billing',       label: 'Billing',        icon: '💰' },
  { id: 'inventory',     label: 'Inventory',      icon: '📦' },
  { id: 'staff',         label: 'Staff',          icon: '👥' },
];

export function Sidebar({ active, onNavigate, collapsed, onToggle }) {
  return (
    <aside style={{
      width: collapsed ? 70 : 240,
      flexShrink: 0,
      background: COLORS.navyMid,
      borderRight: `1px solid ${COLORS.border}`,
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      overflow: 'hidden',
      position: 'sticky',
      top: 0,
      height: '100vh',
      boxShadow: 'inset -1px 0 0 rgba(6, 182, 212, 0.05)',
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px 18px 16px',
        borderBottom: `1px solid ${COLORS.border}`,
        display: 'flex', alignItems: 'center', gap: 12,
        flexShrink: 0,
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: `linear-gradient(135deg, ${COLORS.teal}, ${COLORS.tealDim})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          flexShrink: 0,
          fontWeight: 900,
          color: '#fff',
          boxShadow: `0 4px 12px ${COLORS.teal}44`,
        }}>
          ✚
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, letterSpacing: -0.5, color: COLORS.textPrimary }}>MediCore</div>
            <div style={{ fontSize: 10, color: COLORS.teal, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>HMS</div>
          </div>
        )}
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, padding: '14px 10px', overflowY: 'auto' }}>
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              title={collapsed ? item.label : ''}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: collapsed ? '12px 10px' : '12px 12px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderRadius: 11,
                border: isActive ? `1.5px solid ${COLORS.teal}` : '1.5px solid transparent',
                background: isActive ? `${COLORS.teal}11` : 'transparent',
                color: isActive ? COLORS.teal : COLORS.textSecondary,
                fontWeight: isActive ? 700 : 600,
                fontSize: 13,
                cursor: 'pointer',
                marginBottom: 4,
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = `${COLORS.teal}08`;
                  e.currentTarget.style.borderColor = `${COLORS.border}`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {isActive && (
                    <span style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: COLORS.teal,
                      flexShrink: 0,
                      boxShadow: `0 0 8px ${COLORS.teal}66`,
                    }} />
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        style={{
          margin: '10px 12px 16px',
          background: COLORS.cardBgHover,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 10,
          padding: '10px',
          color: COLORS.textSecondary,
          cursor: 'pointer',
          fontSize: 13,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s ease',
          fontWeight: 600,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.navyLight;
          e.currentTarget.style.color = COLORS.teal;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = COLORS.cardBgHover;
          e.currentTarget.style.color = COLORS.textSecondary;
        }}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? '▶' : '◀ Collapse'}
      </button>
    </aside>
  );
}
