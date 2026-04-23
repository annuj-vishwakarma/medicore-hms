import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SearchBar, SectionHeader, StatusBadge, Badge } from '../components/ui';
import { fmtDate, today } from '../utils/helpers';

const ROLES  = ['Head Nurse','Nurse','Lab Technician','Pharmacist','Receptionist','Ambulance Driver','Ward Boy','Housekeeping','Security'];
const DEPTS  = ['ICU','Emergency','OPD','Pediatric','Pathology','Pharmacy','Admin','General Ward'];
const SHIFTS = ['Morning','Evening','Night'];

const EMPTY_FORM = { id: '', name: '', role: '', dept: '', phone: '', shift: 'Morning', status: 'Active', joinDate: today() };

export function Staff({ staff, setStaff }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [q, setQ] = useState('');

  const filtered = staff.filter((s) =>
    [s.name, s.role, s.dept].some((v) => v?.toLowerCase().includes(q.toLowerCase()))
  );

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const openAdd  = () => { setForm(EMPTY_FORM); setModal(true); };
  const openEdit = (s) => { setForm({ ...s }); setModal(true); };

  const save = () => {
    if (!form.name || !form.role) return alert('Name and role are required.');
    const isNew = !staff.find((s) => s.id === form.id);
    if (isNew) setStaff((prev) => [...prev, { ...form, id: `S${String(prev.length + 1).padStart(3, '0')}` }]);
    else setStaff((prev) => prev.map((s) => (s.id === form.id ? form : s)));
    setModal(false);
  };

  const toggleStatus = (id) =>
    setStaff((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s));

  const shiftColor = { Morning: 'teal', Evening: 'amber', Night: 'purple' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Staff Management"
        action={
          <>
            <SearchBar value={q} onChange={setQ} placeholder="Search staff…" />
            <Button onClick={openAdd}>＋ Add Staff</Button>
          </>
        }
      />

      <Card>
        <Table
          cols={['ID', 'Name', 'Role', 'Department', 'Phone', 'Shift', 'Joined', 'Status', 'Actions']}
          rows={filtered.map((s) => [
            <span style={{ color: COLORS.teal, fontWeight: 700 }}>{s.id}</span>,
            s.name, s.role, s.dept, s.phone,
            <Badge label={s.shift} color={shiftColor[s.shift] || 'gray'} />,
            fmtDate(s.joinDate),
            <StatusBadge status={s.status} />,
            <div style={{ display: 'flex', gap: 4 }}>
              <Button variant="ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => openEdit(s)}>Edit</Button>
              <Button
                variant={s.status === 'Active' ? 'danger' : 'ghost'}
                style={{ padding: '3px 8px', fontSize: 11 }}
                onClick={() => toggleStatus(s.id)}
              >
                {s.status === 'Active' ? 'Deactivate' : 'Activate'}
              </Button>
            </div>,
          ])}
        />
      </Card>

      {modal && (
        <Modal title={form.id && staff.find((s) => s.id === form.id) ? 'Edit Staff' : 'Add Staff'} onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Full Name"   value={form.name}     onChange={set('name')}     required style={{ gridColumn: '1/-1' }} />
            <Input label="Role"        value={form.role}     onChange={set('role')}     options={ROLES}   required />
            <Input label="Department"  value={form.dept}     onChange={set('dept')}     options={DEPTS} />
            <Input label="Phone"       value={form.phone}    onChange={set('phone')} />
            <Input label="Shift"       value={form.shift}    onChange={set('shift')}    options={SHIFTS} />
            <Input label="Join Date"   value={form.joinDate} onChange={set('joinDate')} type="date" />
            <Input label="Status"      value={form.status}   onChange={set('status')}   options={['Active', 'Inactive']} />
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
