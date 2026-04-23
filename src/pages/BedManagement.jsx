import { useState } from 'react';
import { COLORS, WARD_COLORS } from '../theme';
import { Button, Card, Modal, Input, SectionHeader } from '../components/ui';
import { fmtDate, today } from '../utils/helpers';

const WARDS = ['All', 'General', 'ICU', 'Pediatric', 'Private'];

export function BedManagement({ beds, setBeds, patients }) {
  const [ward, setWard] = useState('All');
  const [modal, setModal] = useState(false);
  const [selectedBed, setSelectedBed] = useState(null);
  const [patientId, setPatientId] = useState('');

  const filtered = ward === 'All' ? beds : beds.filter((b) => b.ward === ward);

  const handleAdmit = () => {
    if (!patientId) return alert('Please select a patient.');
    setBeds((prev) =>
      prev.map((b) =>
        b.id === selectedBed.id ? { ...b, status: 'Occupied', patientId, admitDate: today() } : b
      )
    );
    setModal(false);
    setPatientId('');
    setSelectedBed(null);
  };

  const handleDischarge = (bedId) => {
    if (!window.confirm('Discharge the patient from this bed?')) return;
    setBeds((prev) =>
      prev.map((b) =>
        b.id === bedId ? { ...b, status: 'Available', patientId: null, admitDate: null } : b
      )
    );
  };

  const clickBed = (b) => {
    if (b.status === 'Available') {
      setSelectedBed(b);
      setPatientId('');
      setModal(true);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Bed Management"
        action={
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {WARDS.map((w) => (
              <button
                key={w}
                onClick={() => setWard(w)}
                style={{
                  background: ward === w ? COLORS.teal : COLORS.inputBg,
                  color: ward === w ? '#fff' : COLORS.textSecondary,
                  border: `1px solid ${ward === w ? COLORS.teal : COLORS.border}`,
                  borderRadius: 8, padding: '6px 14px', fontSize: 12,
                  fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s',
                  fontFamily: 'inherit',
                }}
              >
                {w}
              </button>
            ))}
          </div>
        }
      />

      {/* Ward summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {['General', 'ICU', 'Pediatric', 'Private'].map((w) => {
          const total = beds.filter((b) => b.ward === w).length;
          const occ   = beds.filter((b) => b.ward === w && b.status === 'Occupied').length;
          const col   = WARD_COLORS[w];
          return (
            <Card key={w} style={{ textAlign: 'center', borderTop: `3px solid ${col}` }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.textPrimary }}>{occ}/{total}</div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>{w} Ward</div>
              <div style={{ fontSize: 11, color: col, marginTop: 3 }}>{total - occ} beds free</div>
            </Card>
          );
        })}
      </div>

      {/* Bed grid */}
      <Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
          {filtered.map((b) => {
            const p   = patients.find((x) => x.id === b.patientId);
            const col = b.status === 'Occupied' ? COLORS.red : COLORS.green;
            const wCol = WARD_COLORS[b.ward];
            return (
              <div
                key={b.id}
                onClick={() => clickBed(b)}
                style={{
                  background: COLORS.inputBg,
                  border: `1px solid ${col}44`,
                  borderTop: `3px solid ${wCol}`,
                  borderRadius: 10, padding: 12,
                  cursor: b.status === 'Available' ? 'pointer' : 'default',
                  transition: 'border-color 0.15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, fontSize: 13, color: COLORS.textPrimary }}>{b.id}</span>
                  <span style={{ width: 8, height: 8, borderRadius: 4, background: col }} />
                </div>
                <div style={{ fontSize: 10, color: wCol, marginTop: 3, fontWeight: 700 }}>{b.ward}</div>

                {b.status === 'Occupied' ? (
                  <>
                    <div style={{ fontSize: 11, color: COLORS.textPrimary, marginTop: 6, fontWeight: 600 }}>
                      {p?.name || b.patientId}
                    </div>
                    <div style={{ fontSize: 10, color: COLORS.textMuted }}>Since {fmtDate(b.admitDate)}</div>
                    <Button
                      variant="danger"
                      style={{ marginTop: 8, fontSize: 10, padding: '3px 0', width: '100%', justifyContent: 'center' }}
                      onClick={(e) => { e.stopPropagation(); handleDischarge(b.id); }}
                    >
                      Discharge
                    </Button>
                  </>
                ) : (
                  <div style={{ fontSize: 10, color: COLORS.green, marginTop: 6 }}>Available — click to admit</div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {modal && (
        <Modal title={`Admit Patient — Bed ${selectedBed?.id} (${selectedBed?.ward})`} onClose={() => setModal(false)}>
          <Input
            label="Select Patient"
            value={patientId}
            onChange={setPatientId}
            options={patients.map((p) => ({ value: p.id, label: `${p.id} — ${p.name}` }))}
            required
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
            <Button onClick={handleAdmit}>Admit Patient</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
