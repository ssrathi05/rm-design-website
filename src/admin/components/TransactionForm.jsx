import { EMPTY_TRANSACTION, TRANSACTION_CATEGORIES } from '../constants.js';

export default function TransactionForm({
  form,
  onChange,
  onSubmit,
  submitLabel,
  busy,
  events = [],
  showEventLink = true,
}) {
  const update = (field) => (e) => {
    onChange((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <form className="admin-form admin-form--grid" onSubmit={onSubmit}>
      <label className="admin-field">
        <span>Merchant / vendor</span>
        <input
          required
          value={form.merchantName}
          onChange={update('merchantName')}
          disabled={busy}
        />
      </label>
      <label className="admin-field">
        <span>Amount ($)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          required
          value={form.amount}
          onChange={update('amount')}
          disabled={busy}
        />
      </label>
      <label className="admin-field">
        <span>Date</span>
        <input type="date" required value={form.date} onChange={update('date')} disabled={busy} />
      </label>
      <label className="admin-field">
        <span>Category</span>
        <select value={form.category} onChange={update('category')} disabled={busy}>
          {TRANSACTION_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
      {showEventLink ? (
        <label className="admin-field admin-field--full">
          <span>Link to event (optional)</span>
          <select value={form.linkedEventId} onChange={update('linkedEventId')} disabled={busy}>
            <option value="">No linked event</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.eventName} — {ev.clientName}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="admin-field admin-field--full">
        <span>Note</span>
        <textarea rows={3} value={form.note} onChange={update('note')} disabled={busy} />
      </label>
      <div className="admin-form-actions admin-field--full">
        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
          {busy ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export { EMPTY_TRANSACTION };
