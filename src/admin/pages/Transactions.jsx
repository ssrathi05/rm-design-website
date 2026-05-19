import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CsvTransactionImport from '../components/CsvTransactionImport.jsx';
import TransactionForm, { EMPTY_TRANSACTION } from '../components/TransactionForm.jsx';
import { listEvents } from '../services/eventsService.js';
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
} from '../services/transactionsService.js';
import { formatCurrency, formatDate } from '../utils.js';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(EMPTY_TRANSACTION);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(true);

  const eventMap = Object.fromEntries(events.map((e) => [e.id, e]));

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [txnRows, eventRows] = await Promise.all([listTransactions(), listEvents()]);
      setTransactions(txnRows);
      setEvents(eventRows);
    } catch (err) {
      setError(err.message || 'Could not load transactions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await createTransaction(form);
      setForm(EMPTY_TRANSACTION);
      await load();
    } catch (err) {
      setError(err.message || 'Could not add transaction.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      await load();
    } catch (err) {
      setError(err.message || 'Could not delete transaction.');
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Transactions</h1>
          <p className="admin-muted">
            Manual entries or CSV import — debit card sync comes later.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? 'Hide form' : '+ Add transaction'}
        </button>
      </header>

      {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}

      {showForm ? (
        <section className="admin-panel">
          <h2>Add transaction</h2>
          <TransactionForm
            form={form}
            onChange={setForm}
            onSubmit={handleCreate}
            submitLabel="Add transaction"
            busy={saving}
            events={events}
          />
        </section>
      ) : null}

      <CsvTransactionImport events={events} onImported={load} />

      <section className="admin-panel">
        <h2>All transactions</h2>
        {loading ? (
          <p className="admin-muted">Loading transactions…</p>
        ) : transactions.length === 0 ? (
          <p className="admin-muted">No transactions yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Merchant</th>
                  <th>Category</th>
                  <th>Linked event</th>
                  <th>Amount</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => {
                  const linked = txn.linkedEventId ? eventMap[txn.linkedEventId] : null;
                  return (
                    <tr key={txn.id}>
                      <td>{formatDate(txn.date)}</td>
                      <td>{txn.merchantName}</td>
                      <td>{txn.category}</td>
                      <td>
                        {linked ? (
                          <Link to={`/admin/events/${linked.id}`} className="admin-table-link">
                            {linked.eventName}
                          </Link>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>{formatCurrency(txn.amount)}</td>
                      <td>
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost admin-btn--small"
                          onClick={() => handleDelete(txn.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
