export const today = () => new Date().toISOString().split('T')[0];

export const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export const fmtDate = (d) => {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const calcAge = (dob) => {
  if (!dob) return '—';
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000)) + ' yrs';
};

export const invoiceTotal = (items, discount) =>
  items.reduce((s, it) => s + (parseFloat(it.amount) || 0), 0) -
  (parseFloat(discount) || 0);

export const genId = (prefix, list) =>
  `${prefix}${String(list.length + 1).padStart(3, '0')}`;

export const stockStatus = (item) => {
  if (item.qty === 0) return 'Out of Stock';
  if (item.qty <= item.minQty) return 'Low Stock';
  return 'Normal';
};
