import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SearchBar, SectionHeader, StatusBadge } from '../components/ui';
import { fmtDate, today } from '../utils/helpers';

const EMPTY_FORM = { patientId: '', doctorId: '', date: today(), time: '', reason: '', status: 'Confirmed', notes: '' };

export function Appointments({ appointments, setAppointments, patients, doctors }) {
  const [q, setQ] = useState('');
  const [filterDate, setFilterDate] = useState(today());
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const filtered = appointments.filter((a) => {
    const p = patients.find((x) => x.id === a.patientId);
    const d = doctors.find((x) => x.id === a.doctorId);
    const matchQ = !q || [p?.name, d?.name, a.reason].some((v) => v?.toLowerCase().includes(q.toLowerCase()));
    const matchDate = !filterDate || a.date === filterDate;
    return matchQ && matchDate;
  });

  const openAdd = () => { setForm(EMPTY_FORM); setModal(true); };

  const save = () => {
    if (!form.patientId || !form.doctorId || !form.date || !form.time)
      return alert('Patient, doctor, date, and time are required.');
    const isNew = !form.id;
    if (isNew) setAppointments((prev) => [...prev, { ...form, id: `A${String(prev.length + 1).padStart(3, '0')}` }]);
    else setAppointments((prev) => prev.map((a) => (a.id === form.id ? form : a)));
    setModal(false);
  };

  const changeStatus = (id, status) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Appointments"
        action={
          <>
            <SearchBar value={q} onChange={setQ} placeholder="Search patient / doctor…" />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              style={{ background: COLORS.inputBg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: '9px 12px', color: COLORS.textPrimary, fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
            />
            <Button onClick={openAdd}>＋ Book Appointment</Button>
          </>
        }
      />

      <Card>
        <Table
          cols={['ID', 'Patient', 'Doctor', 'Date', 'Time', 'Reason', 'Status', 'Actions']}
          rows={[...filtered]
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((a) => {
              const p = patients.find((x) => x.id === a.patientId);
              const d = doctors.find((x) => x.id === a.doctorId);
              return [
                <span style={{ color: COLORS.teal, fontWeight: 700 }}>{a.id}</span>,
                p?.name || '—',
                d?.name || '—',
                fmtDate(a.date),
                a.time,
                a.reason,
                <StatusBadge status={a.status} />,
                <div style={{ display: 'flex', gap: 4 }}>
                  {a.status !== 'Completed' && (
                    <Button variant="ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => changeStatus(a.id, 'Completed')}>✓ Done</Button>
                  )}
                  {a.status !== 'Waiting' && a.status !== 'Completed' && (
                    <Button variant="ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => changeStatus(a.id, 'Waiting')}>Wait</Button>
                  )}
                  {a.status !== 'Cancelled' && (
                    <Button variant="danger" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => changeStatus(a.id, 'Cancelled')}>✕</Button>
                  )}
                </div>,
              ];
            })}
        />
      </Card>

      {modal && (
        <Modal title="Book Appointment" onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Patient" value={form.patientId} onChange={set('patientId')} required
              options={patients.map((p) => ({ value: p.id, label: `${p.id} — ${p.name}` }))}
              style={{ gridColumn: '1/-1' }} />
            <Input label="Doctor" value={form.doctorId} onChange={set('doctorId')} required
              options={doctors.filter((d) => d.status === 'Available').map((d) => ({ value: d.id, label: `${d.name} (${d.specialization})` }))}
              style={{ gridColumn: '1/-1' }} />
            <Input label="Date"   value={form.date}   onChange={set('date')}   type="date" required />
            <Input label="Time"   value={form.time}   onChange={set('time')}   type="time" required />
            <Input label="Reason" value={form.reason} onChange={set('reason')} style={{ gridColumn: '1/-1' }} />
            <Input label="Status" value={form.status} onChange={set('status')} options={['Confirmed', 'Waiting', 'Completed', 'Cancelled']} />
            <Input label="Notes"  value={form.notes}  onChange={set('notes')} />
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button onClick={save}>Book</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
