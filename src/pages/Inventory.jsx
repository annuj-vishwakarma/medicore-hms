import { useState } from 'react';
import { COLORS } from '../theme';
import { Button, Card, Table, Modal, Input, SearchBar, SectionHeader, StatusBadge } from '../components/ui';
import { fmtDate, stockStatus } from '../utils/helpers';

const CATEGORIES = ['Medicine', 'Consumable', 'Equipment', 'Linen', 'Other'];
const EMPTY_FORM = { id: '', name: '', category: '', qty: '', unit: '', minQty: '', supplier: '', expiry: '', costPerUnit: '' };

export function Inventory({ inventory, setInventory }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [q, setQ] = useState('');

  const filtered = inventory.filter((i) =>
    [i.name, i.category, i.supplier].some((v) => v?.toLowerCase().includes(q.toLowerCase()))
  );

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const openAdd  = () => { setForm(EMPTY_FORM); setModal(true); };
  const openEdit = (item) => { setForm({ ...item }); setModal(true); };

  const save = () => {
    if (!form.name) return alert('Item name is required.');
    const isNew = !inventory.find((i) => i.id === form.id);
    const parsed = { ...form, qty: parseInt(form.qty) || 0, minQty: parseInt(form.minQty) || 0, costPerUnit: parseFloat(form.costPerUnit) || 0 };
    if (isNew) setInventory((prev) => [...prev, { ...parsed, id: `INV_I${String(prev.length + 1).padStart(3, '0')}` }]);
    else setInventory((prev) => prev.map((i) => (i.id === form.id ? parsed : i)));
    setModal(false);
  };

  const restock = (item) => {
    const qty = window.prompt(`Restock "${item.name}"\nHow many ${item.unit} to add?`);
    if (qty && !isNaN(parseInt(qty)))
      setInventory((prev) => prev.map((i) => i.id === item.id ? { ...i, qty: i.qty + parseInt(qty) } : i));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionHeader
        title="Inventory"
        action={
          <>
            <SearchBar value={q} onChange={setQ} placeholder="Search items…" />
            <Button onClick={openAdd}>＋ Add Item</Button>
          </>
        }
      />

      <Card>
        <Table
          cols={['ID', 'Item', 'Category', 'Qty', 'Unit', 'Min', 'Cost/Unit', 'Supplier', 'Expiry', 'Status', 'Actions']}
          rows={filtered.map((i) => {
            const ss = stockStatus(i);
            return [
              <span style={{ color: COLORS.teal, fontWeight: 700, fontSize: 11 }}>{i.id}</span>,
              i.name,
              i.category,
              <span style={{ fontWeight: 700, color: i.qty === 0 ? COLORS.red : i.qty <= i.minQty ? COLORS.amber : COLORS.textPrimary }}>{i.qty}</span>,
              i.unit,
              i.minQty,
              `₹${i.costPerUnit}`,
              i.supplier,
              i.expiry === 'N/A' ? '—' : fmtDate(i.expiry),
              <StatusBadge status={ss} />,
              <div style={{ display: 'flex', gap: 4 }}>
                <Button variant="ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => openEdit(i)}>Edit</Button>
                <Button variant="amber" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => restock(i)}>Restock</Button>
              </div>,
            ];
          })}
        />
      </Card>

      {modal && (
        <Modal title={form.id && inventory.find((i) => i.id === form.id) ? 'Edit Item' : 'Add Item'} onClose={() => setModal(false)}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Item Name"      value={form.name}        onChange={set('name')}        required style={{ gridColumn: '1/-1' }} />
            <Input label="Category"       value={form.category}    onChange={set('category')}    options={CATEGORIES} />
            <Input label="Unit"           value={form.unit}        onChange={set('unit')}        placeholder="Tablets / Bottles / Units" />
            <Input label="Current Qty"    value={form.qty}         onChange={set('qty')}         type="number" />
            <Input label="Min Qty (Alert)"value={form.minQty}      onChange={set('minQty')}      type="number" />
            <Input label="Cost / Unit (₹)"value={form.costPerUnit} onChange={set('costPerUnit')} type="number" />
            <Input label="Supplier"       value={form.supplier}    onChange={set('supplier')}    style={{ gridColumn: '1/-1' }} />
            <Input label="Expiry Date"    value={form.expiry === 'N/A' ? '' : form.expiry} onChange={(v) => set('expiry')(v || 'N/A')} type="date" />
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button>
              <Button onClick={save}>Save Item</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
