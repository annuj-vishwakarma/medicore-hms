import { COLORS, WARD_COLORS } from '../theme';
import { StatCard, Card, Table } from '../components/ui';
import { StatusBadge } from '../components/ui';
import { today, fmtDate } from '../utils/helpers';

export function Dashboard({ patients, doctors, appointments, beds, billing, inventory }) {
  const todayAppts = appointments.filter((a) => a.date === today());
  const occupied = beds.filter((b) => b.status === 'Occupied').length;
  const pendingBills = billing.filter((b) => !b.paid).length;
  const lowStock = inventory.filter((i) => i.qty <= i.minQty).length;
  const apptByStatus = todayAppts.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
        <StatCard icon="🧑‍⚕️" label="Total Patients"        value={patients.length}               sub="Registered"                         color={COLORS.teal}   />
        <StatCard icon="👨‍⚕️" label="Doctors"               value={doctors.length}                sub={`${doctors.filter(d => d.status === 'Available').length} available`} color={COLORS.purple} />
        <StatCard icon="📅"   label="Today's Appointments"  value={todayAppts.length}             sub={`${apptByStatus.Waiting || 0} waiting`} color={COLORS.amber}  />
        <StatCard icon="🛏️"  label="Beds Occupied"         value={`${occupied}/${beds.length}`}  sub={`${beds.length - occupied} free`}        color={COLORS.red}    />
        <StatCard icon="💰"   label="Pending Bills"         value={pendingBills}                  sub="Awaiting payment"                       color={COLORS.amber}  />
        <StatCard icon="⚠️"   label="Low Inventory"         value={lowStock}                      sub="Items below minimum"                    color={COLORS.red}    />
      </div>

      {/* Today's appointments */}
      <Card>
        <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: COLORS.textSecondary }}>
          Today's Appointments ({todayAppts.length})
        </h3>
        <Table
          cols={['Patient', 'Doctor', 'Time', 'Reason', 'Status']}
          rows={todayAppts.map((a) => {
            const p = patients.find((x) => x.id === a.patientId);
            const d = doctors.find((x) => x.id === a.doctorId);
            return [p?.name || '—', d?.name || '—', a.time, a.reason, <StatusBadge status={a.status} />];
          })}
          emptyMsg="No appointments today."
        />
      </Card>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Bed Occupancy */}
        <Card>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: COLORS.textSecondary }}>Bed Occupancy by Ward</h3>
          {['General', 'ICU', 'Pediatric', 'Private'].map((ward) => {
            const total = beds.filter((b) => b.ward === ward).length;
            const occ   = beds.filter((b) => b.ward === ward && b.status === 'Occupied').length;
            const pct   = total ? Math.round((occ / total) * 100) : 0;
            const col   = pct > 80 ? COLORS.red : pct > 50 ? COLORS.amber : COLORS.teal;
            return (
              <div key={ward} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 13, color: COLORS.textPrimary }}>{ward}</span>
                  <span style={{ fontSize: 12, color: COLORS.textSecondary }}>{occ}/{total} &nbsp;({pct}%)</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: COLORS.border }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: col, borderRadius: 3, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            );
          })}
        </Card>

        {/* Inventory Alerts */}
        <Card>
          <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: COLORS.textSecondary }}>Inventory Alerts</h3>
          {inventory.filter((i) => i.qty <= i.minQty).length === 0 ? (
            <p style={{ color: COLORS.textMuted, fontSize: 13 }}>✅ All items are adequately stocked.</p>
          ) : (
            inventory.filter((i) => i.qty <= i.minQty).map((i) => (
              <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: `1px solid ${COLORS.border}22` }}>
                <span style={{ fontSize: 13, color: COLORS.textPrimary }}>{i.name}</span>
                <span style={{ fontSize: 12, color: i.qty === 0 ? COLORS.red : COLORS.amber, fontWeight: 700 }}>
                  {i.qty === 0 ? '🔴 Out of Stock' : `🟡 Low: ${i.qty} ${i.unit}`}
                </span>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
