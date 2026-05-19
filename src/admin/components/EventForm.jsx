import { computeBalance } from '../services/eventsService.js';
import { EMPTY_EVENT, EVENT_STATUSES, EVENT_TYPES } from '../constants.js';

export default function EventForm({ form, onChange, onSubmit, submitLabel, busy }) {
  const update = (field) => (e) => {
    const value = e.target.value;
    onChange((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'totalPrice' || field === 'depositPaid') {
        next.balanceRemaining = computeBalance(
          field === 'totalPrice' ? value : prev.totalPrice,
          field === 'depositPaid' ? value : prev.depositPaid,
        ).toFixed(2);
      }
      return next;
    });
  };

  return (
    <form className="admin-form admin-form--grid" onSubmit={onSubmit}>
      <label className="admin-field">
        <span>Client name</span>
        <input required value={form.clientName} onChange={update('clientName')} disabled={busy} />
      </label>
      <label className="admin-field">
        <span>Event name</span>
        <input required value={form.eventName} onChange={update('eventName')} disabled={busy} />
      </label>
      <label className="admin-field">
        <span>Event type</span>
        <select value={form.eventType} onChange={update('eventType')} disabled={busy}>
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className="admin-field">
        <span>Status</span>
        <select value={form.status} onChange={update('status')} disabled={busy}>
          {EVENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      <label className="admin-field">
        <span>Event date</span>
        <input type="date" required value={form.date} onChange={update('date')} disabled={busy} />
      </label>
      <label className="admin-field">
        <span>Location</span>
        <input required value={form.location} onChange={update('location')} disabled={busy} />
      </label>
      <label className="admin-field">
        <span>Total price ($)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          required
          value={form.totalPrice}
          onChange={update('totalPrice')}
          disabled={busy}
        />
      </label>
      <label className="admin-field">
        <span>Deposit paid ($)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          required
          value={form.depositPaid}
          onChange={update('depositPaid')}
          disabled={busy}
        />
      </label>
      <label className="admin-field">
        <span>Balance remaining ($)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          readOnly
          value={form.balanceRemaining}
          disabled
        />
      </label>
      <label className="admin-field admin-field--full">
        <span>Notes</span>
        <textarea rows={4} value={form.notes} onChange={update('notes')} disabled={busy} />
      </label>
      <div className="admin-form-actions admin-field--full">
        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
          {busy ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export { EMPTY_EVENT };
