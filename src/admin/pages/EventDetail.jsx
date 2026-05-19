import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EventForm from '../components/EventForm.jsx';
import TransactionForm, { EMPTY_TRANSACTION } from '../components/TransactionForm.jsx';
import { deleteEvent, getEvent, updateEvent } from '../services/eventsService.js';
import {
  createTransaction,
  deleteTransaction,
  listTransactionsByEvent,
  sumExpenses,
} from '../services/transactionsService.js';
import { eventToForm, formatCurrency, formatDate } from '../utils.js';

export default function EventDetail() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [txnForm, setTxnForm] = useState({ ...EMPTY_TRANSACTION, linkedEventId: eventId });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [txnSaving, setTxnSaving] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [eventRow, txnRows] = await Promise.all([
        getEvent(eventId),
        listTransactionsByEvent(eventId),
      ]);
      if (!eventRow) {
        setError('Event not found.');
        setEvent(null);
        return;
      }
      setEvent(eventRow);
      setForm(eventToForm(eventRow));
      setTransactions(txnRows);
      setTxnForm((prev) => ({ ...prev, linkedEventId: eventId }));
    } catch (err) {
      setError(err.message || 'Could not load event.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [eventId]);

  const finances = useMemo(() => {
    if (!event) return null;
    const expenses = sumExpenses(transactions);
    const revenue = event.totalPrice || 0;
    return {
      revenue,
      expenses,
      profit: revenue - expenses,
    };
  }, [event, transactions]);

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await updateEvent(eventId, form);
      await load();
    } catch (err) {
      setError(err.message || 'Could not save event.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setTxnSaving(true);
    setError('');
    try {
      await createTransaction({ ...txnForm, linkedEventId: eventId });
      setTxnForm({ ...EMPTY_TRANSACTION, linkedEventId: eventId, date: txnForm.date });
      await load();
    } catch (err) {
      setError(err.message || 'Could not add transaction.');
    } finally {
      setTxnSaving(false);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    setError('');
    try {
      await deleteTransaction(id);
      await load();
    } catch (err) {
      setError(err.message || 'Could not delete transaction.');
    }
  };

  const handleDeleteEvent = async () => {
    if (!window.confirm('Delete this event? Linked transactions will remain but become unlinked.')) {
      return;
    }
    try {
      await deleteEvent(eventId);
      navigate('/admin/events', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not delete event.');
    }
  };

  if (loading) return <p className="admin-muted">Loading event…</p>;
  if (!event || !form) {
    return (
      <div className="admin-page">
        <p className="admin-alert admin-alert--error">{error || 'Event not found.'}</p>
        <Link to="/admin/events" className="admin-link">
          ← Back to events
        </Link>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <Link to="/admin/events" className="admin-link">
          ← Events
        </Link>
        <h1>{event.eventName}</h1>
        <p className="admin-muted">
          {event.clientName} · {formatDate(event.date)} · {event.location}
        </p>
      </header>

      {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}

      <div className="admin-stat-grid admin-stat-grid--compact">
        <article className="admin-stat-card">
          <span className="admin-stat-label">Revenue</span>
          <strong className="admin-stat-value">{formatCurrency(finances.revenue)}</strong>
        </article>
        <article className="admin-stat-card">
          <span className="admin-stat-label">Expenses</span>
          <strong className="admin-stat-value">{formatCurrency(finances.expenses)}</strong>
        </article>
        <article className="admin-stat-card admin-stat-card--highlight">
          <span className="admin-stat-label">Est. profit</span>
          <strong className="admin-stat-value">{formatCurrency(finances.profit)}</strong>
        </article>
        <article className="admin-stat-card">
          <span className="admin-stat-label">Balance due</span>
          <strong className="admin-stat-value">{formatCurrency(event.balanceRemaining)}</strong>
        </article>
      </div>

      <section className="admin-panel">
        <h2>Event details</h2>
        <EventForm
          form={form}
          onChange={setForm}
          onSubmit={handleSaveEvent}
          submitLabel="Save changes"
          busy={saving}
        />
        <button
          type="button"
          className="admin-btn admin-btn--danger admin-btn--small"
          onClick={handleDeleteEvent}
        >
          Delete event
        </button>
      </section>

      <section className="admin-panel">
        <h2>Linked transactions</h2>
        {transactions.length === 0 ? (
          <p className="admin-muted">No expenses linked to this event yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Merchant</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>{formatDate(txn.date)}</td>
                    <td>{txn.merchantName}</td>
                    <td>{txn.category}</td>
                    <td>{formatCurrency(txn.amount)}</td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn--ghost admin-btn--small"
                        onClick={() => handleDeleteTransaction(txn.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="admin-panel">
        <h2>Add expense for this event</h2>
        <TransactionForm
          form={txnForm}
          onChange={setTxnForm}
          onSubmit={handleAddTransaction}
          submitLabel="Add transaction"
          busy={txnSaving}
          showEventLink={false}
        />
      </section>
    </div>
  );
}
