import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Modal, Input, SearchBar, SectionHeader, StatusBadge } from '../components/ui';

const SPECIALIZATIONS = [
  'Cardiology','Orthopedics','Pediatrics','General Medicine',
  'Gynecology','Dermatology','ENT','Neurology','Ophthalmology','Psychiatry','Surgery',
];
const EMPTY_FORM = { id: '', name: '', specialization: '', qualification: '', phone: '', email: '', schedule: '', fee: '', status: 'Available' };

export function Doctors({ doctors, setDoctors }) {
  const [q, setQ] = useState('');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = doctors.filter((d) =>
    [d.name, d.specialization, d.id].some((v) => v?.toLowerCase().includes(q.toLowerCase()))
  );

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const openAdd = () => { setForm(EMPTY_FORM); setModal(true); };
  const openEdit = (d) => { setForm({ ...d }); setModal(true); };

  const save = () => {
    if (!form.name || !form.specialization) return alert('Name and specialization required.');
    const isNew = !doctors.find((d) => d.id === form.id);
    if (isNew) setDoctors((prev) => [...prev, { ...form, id: `D${String(prev.length + 1).padStart(3, '0')}` }]);
    else setDoctors((prev) => prev.map((d) => (d.id === form.id ? form : d)));
    setModal(false);
  };

  const toggleStatus = (id) => {
    setDoctors((prev) => prev.map((d) =>
      d.id === id ? { ...d, status: d.status === 'Available' ? 'On Leave' : 'Available' } : d
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Doctors"
        action={
          <>
            <SearchBar value={q} onChange={setQ} placeholder="Search doctors…" />
            <Button onClick={openAdd}>＋ Add Doctor</Button>
          </>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map((d) => (
          <Card key={d.id}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 24,
                background: COLORS.teal + '20',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, flexShrink: 0,
              }}>
                👨‍⚕️
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: COLORS.textPrimary }}>{d.name}</div>
                <div style={{ fontSize: 12, color: COLORS.teal, marginTop: 2 }}>{d.specialization}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{d.qualification}</div>
              </div>
              <StatusBadge status={d.status} />
            </div>

            <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[['📞', d.phone], ['✉️', d.email], ['🕐', d.schedule], ['💰', `₹${d.fee} / visit`]].map(([icon, val], i) => (
                <div key={i} style={{ fontSize: 12, color: COLORS.textSecondary, display: 'flex', gap: 5, alignItems: 'center', overflow: 'hidden' }}>
                  <span>{icon}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{val}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <Button variant="ghost" style={{ flex: 1, fontSize: 12, padding: '6px 0', justifyContent: 'center' }} onClick={() => openEdit(d)}>
                Edit
              </Button>
              <Button
                variant={d.status === 'Available' ? 'ghost' : 'amber'}
                style={{ flex: 1, fontSize: 12, padding: '6px 0', justifyContent: 'center' }}
                onClick={() => toggleStatus(d.id)}
              >
                {d.status === 'Available' ? 'Set Leave' : 'Mark Available'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {modal && (
        <Modal title={form.id && doctors.find((d) => d.id === form.id) ? 'Edit Doctor' : 'Add Doctor'} onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Full Name"       value={form.name}           onChange={set('name')}           required style={{ gridColumn: '1/-1' }} />
            <Input label="Specialization"  value={form.specialization} onChange={set('specialization')} options={SPECIALIZATIONS} required />
            <Input label="Qualification"   value={form.qualification}  onChange={set('qualification')} />
            <Input label="Phone"           value={form.phone}          onChange={set('phone')} />
            <Input label="Email"           value={form.email}          onChange={set('email')}          type="email" />
            <Input label="Schedule"        value={form.schedule}       onChange={set('schedule')}       placeholder="Mon-Fri 9AM-1PM" />
            <Input label="Fee (₹)"         value={form.fee}            onChange={set('fee')}            type="number" />
            <Input label="Status"          value={form.status}         onChange={set('status')}         options={['Available', 'On Leave', 'Inactive']} />
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button onClick={save}>Save</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
