import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SearchBar, SectionHeader, Badge } from '../components/ui';
import { calcAge, fmtDate, today } from '../utils/helpers';

const EMPTY_FORM = { id: '', name: '', dob: '', gender: '', blood: '', phone: '', address: '', allergy: '', emergencyContact: '' };

export function Patients({ patients, setPatients }) {
  const [q, setQ] = useState('');
  const [modal, setModal] = useState(null); // 'add' | 'edit' | null
  const [viewPatient, setViewPatient] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = patients.filter((p) =>
    [p.name, p.id, p.phone].some((v) => v?.toLowerCase().includes(q.toLowerCase()))
  );

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, id: `P${String(patients.length + 1).padStart(3, '0')}` });
    setModal('add');
  };

  const openEdit = (p) => { setForm({ ...p }); setModal('edit'); };

  const save = () => {
    if (!form.name || !form.phone) return alert('Name and phone are required.');
    if (modal === 'add') setPatients((prev) => [...prev, { ...form, registered: today() }]);
    else setPatients((prev) => prev.map((p) => (p.id === form.id ? form : p)));
    setModal(null);
  };

  const remove = (id) => {
    if (window.confirm('Delete this patient record permanently?'))
      setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Patient Registry"
        action={
          <>
            <SearchBar value={q} onChange={setQ} placeholder="Search by name, ID, phone…" />
            <Button onClick={openAdd}>＋ New Patient</Button>
          </>
        }
      />

      <Card>
        <Table
          cols={['ID', 'Name', 'Age / Gender', 'Blood', 'Phone', 'Allergies', 'Registered', 'Actions']}
          rows={filtered.map((p) => [
            <span style={{ color: COLORS.teal, fontWeight: 700 }}>{p.id}</span>,
            p.name,
            `${calcAge(p.dob)} / ${p.gender || '—'}`,
            <Badge label={p.blood || '—'} color="purple" />,
            p.phone,
            <span style={{ color: p.allergy && p.allergy !== 'None' ? COLORS.red : COLORS.textMuted }}>
              {p.allergy || '—'}
            </span>,
            fmtDate(p.registered),
            <div style={{ display: 'flex', gap: 6 }}>
              <Button variant="ghost" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setViewPatient(p)}>View</Button>
              <Button variant="ghost" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => openEdit(p)}>Edit</Button>
              <Button variant="danger" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => remove(p.id)}>Del</Button>
            </div>,
          ])}
        />
      </Card>

      {/* Add / Edit modal */}
      {(modal === 'add' || modal === 'edit') && (
        <Modal title={modal === 'add' ? 'Register New Patient' : 'Edit Patient'} onClose={() => setModal(null)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Patient ID"         value={form.id}               onChange={set('id')}               disabled={modal === 'edit'} />
            <Input label="Full Name"          value={form.name}             onChange={set('name')}             required />
            <Input label="Date of Birth"      value={form.dob}              onChange={set('dob')}              type="date" />
            <Input label="Gender"             value={form.gender}           onChange={set('gender')}           options={['Male', 'Female', 'Other']} />
            <Input label="Blood Group"        value={form.blood}            onChange={set('blood')}            options={['A+','A-','B+','B-','AB+','AB-','O+','O-']} />
            <Input label="Phone"              value={form.phone}            onChange={set('phone')}            required />
            <Input label="Address"            value={form.address}          onChange={set('address')}          style={{ gridColumn: '1/-1' }} />
            <Input label="Allergies"          value={form.allergy}          onChange={set('allergy')}          placeholder="None / list allergies" />
            <Input label="Emergency Contact"  value={form.emergencyContact} onChange={set('emergencyContact')} placeholder="Name — Phone" />
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="ghost" onClick={() => setModal(null)}>Cancel</Button>
              <Button onClick={save}>Save Patient</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* View modal */}
      {viewPatient && (
        <Modal title="Patient Details" onClose={() => setViewPatient(null)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              ['ID', viewPatient.id],
              ['Name', viewPatient.name],
              ['Date of Birth', viewPatient.dob ? fmtDate(viewPatient.dob) : '—'],
              ['Age', calcAge(viewPatient.dob)],
              ['Gender', viewPatient.gender],
              ['Blood Group', viewPatient.blood],
              ['Phone', viewPatient.phone],
              ['Registered', fmtDate(viewPatient.registered)],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k}</div>
                <div style={{ fontSize: 14, color: COLORS.textPrimary, marginTop: 3 }}>{v || '—'}</div>
              </div>
            ))}
            <div style={{ gridColumn: '1/-1' }}>
              <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Address</div>
              <div style={{ fontSize: 14, color: COLORS.textPrimary, marginTop: 3 }}>{viewPatient.address || '—'}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Allergies</div>
              <div style={{ fontSize: 14, color: viewPatient.allergy && viewPatient.allergy !== 'None' ? COLORS.red : COLORS.textPrimary, marginTop: 3 }}>
                {viewPatient.allergy || 'None'}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Emergency Contact</div>
              <div style={{ fontSize: 14, color: COLORS.textPrimary, marginTop: 3 }}>{viewPatient.emergencyContact || '—'}</div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
