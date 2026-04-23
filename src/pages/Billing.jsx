import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SectionHeader, StatCard, Badge } from '../components/ui';
import { fmtDate, today, invoiceTotal } from '../utils/helpers';

const EMPTY_FORM = { patientId: '', items: [{ desc: '', amount: '' }], discount: '', paid: false, payMode: '' };

export function Billing({ billing, setBilling, patients }) {
  const [modal, setModal] = useState(false);
  const [viewInv, setViewInv] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const addItem    = () => setForm((f) => ({ ...f, items: [...f.items, { desc: '', amount: '' }] }));
  const removeItem = (i) => setForm((f) => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }));
  const updateItem = (i, key, val) =>
    setForm((f) => ({ ...f, items: f.items.map((it, idx) => idx === i ? { ...it, [key]: val } : it) }));

  const save = () => {
    if (!form.patientId) return alert('Please select a patient.');
    setBilling((prev) => [
      ...prev,
      { ...form, id: `INV${String(prev.length + 1).padStart(3, '0')}`, date: today() },
    ]);
    setModal(false);
    setForm(EMPTY_FORM);
  };

  const collectPayment = (id) => {
    const mode = window.prompt('Payment mode?\n(Cash / Card / UPI / Cheque)', 'Cash');
    if (mode) setBilling((prev) => prev.map((b) => b.id === id ? { ...b, paid: true, payMode: mode } : b));
  };

  const revenue = billing.filter((b) => b.paid).reduce((s, b) => s + invoiceTotal(b.items, b.discount), 0);
  const pending  = billing.filter((b) => !b.paid).reduce((s, b) => s + invoiceTotal(b.items, b.discount), 0);

  const formTotal = invoiceTotal(form.items, form.discount);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader title="Billing & Invoices" action={<Button onClick={() => { setForm(EMPTY_FORM); setModal(true); }}>＋ New Invoice</Button>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatCard icon="💰" label="Total Revenue"   value={`₹${revenue.toLocaleString('en-IN')}`} sub="Collected"    color={COLORS.green}  />
        <StatCard icon="⏳" label="Pending Amount"  value={`₹${pending.toLocaleString('en-IN')}`}  sub="Outstanding" color={COLORS.amber}  />
        <StatCard icon="🧾" label="Total Invoices"  value={billing.length}                          sub={`${billing.filter((b) => b.paid).length} paid`} color={COLORS.teal} />
      </div>

      <Card>
        <Table
          cols={['Invoice', 'Patient', 'Date', 'Gross', 'Discount', 'Net', 'Status', 'Actions']}
          rows={billing.map((b) => {
            const p   = patients.find((x) => x.id === b.patientId);
            const gross = b.items.reduce((s, i) => s + (parseFloat(i.amount) || 0), 0);
            const net   = invoiceTotal(b.items, b.discount);
            return [
              <span style={{ color: COLORS.teal, fontWeight: 700 }}>{b.id}</span>,
              p?.name || '—',
              fmtDate(b.date),
              `₹${gross.toLocaleString('en-IN')}`,
              b.discount ? `₹${b.discount}` : '—',
              <span style={{ fontWeight: 700 }}>₹{net.toLocaleString('en-IN')}</span>,
              b.paid ? <Badge label={`Paid · ${b.payMode}`} color="green" /> : <Badge label="Pending" color="amber" />,
              <div style={{ display: 'flex', gap: 6 }}>
                <Button variant="ghost" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setViewInv(b)}>View</Button>
                {!b.paid && <Button variant="amber" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => collectPayment(b.id)}>Collect</Button>}
              </div>,
            ];
          })}
        />
      </Card>

      {/* New Invoice Modal */}
      {modal && (
        <Modal title="New Invoice" onClose={() => setModal(false)} maxWidth={620}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Input label="Patient" value={form.patientId} onChange={set('patientId')} required
              options={patients.map((p) => ({ value: p.id, label: `${p.id} — ${p.name}` }))} />

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <label style={{ fontSize: 12, color: COLORS.textSecondary, fontWeight: 700 }}>ITEMS</label>
                <Button variant="ghost" style={{ fontSize: 12, padding: '4px 10px' }} onClick={addItem}>＋ Add Item</Button>
              </div>
              {form.items.map((it, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '3fr 1fr auto', gap: 8, marginBottom: 8 }}>
                  <Input value={it.desc}   onChange={(v) => updateItem(i, 'desc', v)}   placeholder="Description" />
                  <Input value={it.amount} onChange={(v) => updateItem(i, 'amount', v)} placeholder="₹" type="number" />
                  <button onClick={() => removeItem(i)} disabled={form.items.length === 1}
                    style={{ background: 'none', border: 'none', color: COLORS.red, cursor: 'pointer', fontSize: 20, alignSelf: 'flex-end', opacity: form.items.length === 1 ? 0.3 : 1 }}>
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, alignItems: 'end' }}>
              <Input label="Discount (₹)" value={form.discount} onChange={set('discount')} type="number" />
              <div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>Net Total</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.teal }}>₹{formTotal.toLocaleString('en-IN')}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button onClick={save}>Create Invoice</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* View Invoice Modal */}
      {viewInv && (
        <Modal title={`Invoice — ${viewInv.id}`} onClose={() => setViewInv(null)}>
          {(() => {
            const p   = patients.find((x) => x.id === viewInv.patientId);
            const net = invoiceTotal(viewInv.items, viewInv.discount);
            const gross = viewInv.items.reduce((s, i) => s + (parseFloat(i.amount) || 0), 0);
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {[['Invoice No.', viewInv.id], ['Patient', `${p?.name} (${p?.id})`], ['Date', fmtDate(viewInv.date)], ['Status', viewInv.paid ? `Paid · ${viewInv.payMode}` : 'Pending']].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ fontSize: 10, color: COLORS.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>{k}</div>
                      <div style={{ fontSize: 13, color: COLORS.textPrimary, marginTop: 2 }}>{v}</div>
                    </div>
                  ))}
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <th style={{ textAlign: 'left', padding: '8px', color: COLORS.textMuted }}>Description</th>
                      <th style={{ textAlign: 'right', padding: '8px', color: COLORS.textMuted }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewInv.items.map((it, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}22` }}>
                        <td style={{ padding: '8px', color: COLORS.textPrimary }}>{it.desc}</td>
                        <td style={{ padding: '8px', textAlign: 'right', color: COLORS.textPrimary }}>₹{parseFloat(it.amount).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                    {viewInv.discount > 0 && (
                      <tr>
                        <td style={{ padding: '8px', color: COLORS.green }}>Discount</td>
                        <td style={{ padding: '8px', textAlign: 'right', color: COLORS.green }}>−₹{viewInv.discount}</td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot>
                    <tr style={{ borderTop: `2px solid ${COLORS.border}` }}>
                      <td style={{ padding: '12px 8px', fontWeight: 800, color: COLORS.textPrimary }}>NET TOTAL</td>
                      <td style={{ padding: '12px 8px', textAlign: 'right', fontWeight: 900, fontSize: 20, color: COLORS.teal }}>₹{net.toLocaleString('en-IN')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
}
