export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount ?? 0);
}

export function formatTimestamp(ts) {
  if (!ts) return '—';
  const d = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatDate(isoDate) {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function eventToForm(event) {
  if (!event) return null;
  return {
    clientName: event.clientName ?? '',
    eventName: event.eventName ?? '',
    eventType: event.eventType ?? '',
    date: event.date ?? '',
    location: event.location ?? '',
    totalPrice: event.totalPrice?.toString() ?? '',
    depositPaid: event.depositPaid?.toString() ?? '',
    balanceRemaining: event.balanceRemaining?.toString() ?? '',
    status: event.status ?? 'inquiry',
    notes: event.notes ?? '',
  };
}

export function transactionToForm(transaction) {
  if (!transaction) return null;
  return {
    merchantName: transaction.merchantName ?? '',
    amount: transaction.amount?.toString() ?? '',
    date: transaction.date ?? '',
    category: transaction.category ?? '',
    note: transaction.note ?? '',
    linkedEventId: transaction.linkedEventId ?? '',
  };
}
