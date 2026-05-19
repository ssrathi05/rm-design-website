import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EventForm, { EMPTY_EVENT } from '../components/EventForm.jsx';
import { createEvent, listEvents } from '../services/eventsService.js';
import { formatCurrency, formatDate } from '../utils.js';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_EVENT);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setEvents(await listEvents());
    } catch (err) {
      setError(err.message || 'Could not load events.');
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
      const eventId = await createEvent(form);
      if (fromBookingId) {
        await updateBooking(fromBookingId, {
          status: 'converted',
          linkedEventId: eventId,
        });
        setFromBookingId(null);
      }
      setForm(EMPTY_EVENT);
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.message || 'Could not create event.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Events</h1>
          <p className="admin-muted">Track clients, pricing, and event status.</p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? 'Cancel' : '+ New event'}
        </button>
      </header>

      {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}

      {showForm ? (
        <section className="admin-panel">
          <h2>{fromBookingId ? 'Create event from booking' : 'Create event'}</h2>
          <EventForm
            form={form}
            onChange={setForm}
            onSubmit={handleCreate}
            submitLabel="Create event"
            busy={saving}
          />
        </section>
      ) : null}

      <section className="admin-panel">
        <h2>All events</h2>
        {loading ? (
          <p className="admin-muted">Loading events…</p>
        ) : events.length === 0 ? (
          <p className="admin-muted">No events yet. Create your first event above.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <Link to={`/admin/events/${event.id}`} className="admin-table-link">
                        {event.eventName}
                      </Link>
                      <span className="admin-table-sub">{event.eventType}</span>
                    </td>
                    <td>{event.clientName}</td>
                    <td>{formatDate(event.date)}</td>
                    <td>
                      <span className={`admin-badge admin-badge--${event.status}`}>
                        {event.status}
                      </span>
                    </td>
                    <td>{formatCurrency(event.totalPrice)}</td>
                    <td>{formatCurrency(event.balanceRemaining)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

