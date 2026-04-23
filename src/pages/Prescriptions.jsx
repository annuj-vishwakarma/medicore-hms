import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SectionHeader } from '../components/ui';
import { fmtDate, today } from '../utils/helpers';

const EMPTY_MED = { name: '', dosage: '', duration: '', instructions: '' };
const EMPTY_FORM = { patientId: '', doctorId: '', diagnosis: '', medicines: [{ ...EMPTY_MED }], notes: '', followUp: '' };

export function Prescriptions({ prescriptions, setPrescriptions, patients, doctors }) {
  const [modal, setModal] = useState(false);
  const [viewRx, setViewRx] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const addMed    = () => setForm((f) => ({ ...f, medicines: [...f.medicines, { ...EMPTY_MED }] }));
  const removeMed = (i) => setForm((f) => ({ ...f, medicines: f.medicines.filter((_, idx) => idx !== i) }));
  const updateMed = (i, key, val) =>
    setForm((f) => ({ ...f, medicines: f.medicines.map((m, idx) => idx === i ? { ...m, [key]: val } : m) }));

  const save = () => {
    if (!form.patientId || !form.doctorId || !form.diagnosis)
      return alert('Patient, doctor, and diagnosis are required.');
    setPrescriptions((prev) => [
      ...prev,
      { ...form, id: `RX${String(prev.length + 1).padStart(3, '0')}`, date: today() },
    ]);
    setModal(false);
    setForm(EMPTY_FORM);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader title="Prescriptions" action={<Button onClick={() => { setForm(EMPTY_FORM); setModal(true); }}>＋ New Prescription</Button>} />

      <Card>
        <Table
          cols={['Rx ID', 'Patient', 'Doctor', 'Date', 'Diagnosis', 'Medicines', 'Follow-Up', 'Action']}
          rows={prescriptions.map((rx) => {
            const p = patients.find((x) => x.id === rx.patientId);
            const d = doctors.find((x) => x.id === rx.doctorId);
            return [
              <span style={{ color: COLORS.teal, fontWeight: 700 }}>{rx.id}</span>,
              p?.name || '—', d?.name || '—', fmtDate(rx.date),
              rx.diagnosis,
              <span style={{ color: COLORS.textSecondary }}>{rx.medicines.length} med(s)</span>,
              rx.followUp ? fmtDate(rx.followUp) : '—',
              <Button variant="ghost" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setViewRx(rx)}>View Rx</Button>,
            ];
          })}
        />
      </Card>

      {/* New Prescription Modal */}
      {modal && (
        <Modal title="New Prescription" onClose={() => setModal(false)} maxWidth={680}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Input label="Patient" value={form.patientId} onChange={set('patientId')} required
                options={patients.map((p) => ({ value: p.id, label: `${p.id} — ${p.name}` }))} />
              <Input label="Doctor"  value={form.doctorId}  onChange={set('doctorId')}  required
                options={doctors.map((d) => ({ value: d.id, label: d.name }))} />
              <Input label="Diagnosis" value={form.diagnosis} onChange={set('diagnosis')} required style={{ gridColumn: '1/-1' }} />
            </div>

            {/* Medicines */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <label style={{ fontSize: 12, color: COLORS.textSecondary, fontWeight: 700, letterSpacing: 0.5 }}>MEDICINES</label>
                <Button variant="ghost" style={{ fontSize: 12, padding: '4px 10px' }} onClick={addMed}>＋ Add Medicine</Button>
              </div>
              {form.medicines.map((m, i) => (
                <div key={i} style={{
                  background: COLORS.inputBg, borderRadius: 8, padding: 12,
                  marginBottom: 8,
                  display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: 8, alignItems: 'end',
                }}>
                  <Input label={i === 0 ? 'Medicine Name' : ''} value={m.name}         onChange={(v) => updateMed(i, 'name', v)}         placeholder="e.g. Paracetamol 500mg" />
                  <Input label={i === 0 ? 'Dosage' : ''}        value={m.dosage}       onChange={(v) => updateMed(i, 'dosage', v)}       placeholder="1-0-1" />
                  <Input label={i === 0 ? 'Duration' : ''}      value={m.duration}     onChange={(v) => updateMed(i, 'duration', v)}     placeholder="5 days" />
                  <Input label={i === 0 ? 'Instructions' : ''}  value={m.instructions} onChange={(v) => updateMed(i, 'instructions', v)} placeholder="After food" />
                  <button
                    onClick={() => removeMed(i)}
                    disabled={form.medicines.length === 1}
                    style={{ background: 'none', border: 'none', color: COLORS.red, cursor: 'pointer', fontSize: 18, marginBottom: 2, opacity: form.medicines.length === 1 ? 0.3 : 1 }}
                  >✕</button>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Input label="Notes"         value={form.notes}    onChange={set('notes')}    placeholder="Special instructions…" />
              <Input label="Follow-Up Date" value={form.followUp} onChange={set('followUp')} type="date" />
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button onClick={save}>Save Prescription</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* View Rx Modal */}
      {viewRx && (
        <Modal title={`Prescription — ${viewRx.id}`} onClose={() => setViewRx(null)} maxWidth={620}>
          {(() => {
            const p = patients.find((x) => x.id === viewRx.patientId);
            const d = doctors.find((x) => x.id === viewRx.doctorId);
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ background: COLORS.teal + '15', border: `1px solid ${COLORS.teal}33`, borderRadius: 10, padding: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {[['Patient', `${p?.name} (${p?.id})`], ['Doctor', d?.name], ['Date', fmtDate(viewRx.date)], ['Diagnosis', viewRx.diagnosis]].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                      <div style={{ fontSize: 13, color: COLORS.textPrimary, marginTop: 2, fontWeight: 600 }}>{v}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 10, letterSpacing: 0.5 }}>MEDICINES</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        {['Medicine', 'Dosage', 'Duration', 'Instructions'].map((c) => (
                          <th key={c} style={{ padding: '6px 8px', textAlign: 'left', color: COLORS.textMuted, fontWeight: 700 }}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {viewRx.medicines.map((m, i) => (
                        <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}22` }}>
                          {[m.name, m.dosage, m.duration, m.instructions].map((v, j) => (
                            <td key={j} style={{ padding: '8px', color: COLORS.textPrimary }}>{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {viewRx.notes && (
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 4 }}>NOTES</div>
                    <div style={{ fontSize: 13, color: COLORS.textPrimary }}>{viewRx.notes}</div>
                  </div>
                )}
                {viewRx.followUp && (
                  <div style={{ fontSize: 13, color: COLORS.amber }}>📅 Follow-up: {fmtDate(viewRx.followUp)}</div>
                )}
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
}
