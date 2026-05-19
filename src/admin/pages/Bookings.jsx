import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BOOKING_STATUSES } from '../constants.js';
import { listBookings, updateBooking } from '../services/bookingsService.js';
import { formatDate, formatTimestamp } from '../utils.js';

export default function Bookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setBookings(await listBookings());
    } catch (err) {
      setError(err.message || 'Could not load bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered =
    filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const handleStatusChange = async (id, status) => {
    try {
      await updateBooking(id, { status });
      await load();
    } catch (err) {
      setError(err.message || 'Could not update status.');
    }
  };

  const handleNotesBlur = async (id, adminNotes) => {
    try {
      await updateBooking(id, { adminNotes });
    } catch (err) {
      setError(err.message || 'Could not save notes.');
    }
  };

  const startEventFromBooking = (booking) => {
    navigate('/admin/events', {
      state: {
        draftEvent: {
          clientName: booking.name,
          eventName: booking.subject || 'New event',
          notes: [
            `From consultation request (${booking.email})`,
            `Preferred call: ${formatDate(booking.callDate)} ${booking.callTime}`,
            booking.phone ? `Phone: ${booking.phone}` : null,
            '',
            booking.message,
          ]
            .filter(Boolean)
            .join('\n'),
        },
        fromBookingId: booking.id,
      },
    });
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Bookings</h1>
          <p className="admin-muted">
            Consultation requests from the public website booking form.
          </p>
        </div>
        <div className="admin-filter-row">
          <label className="admin-field admin-field--inline">
            <span>Status</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              {BOOKING_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}

      <section className="admin-panel">
        {loading ? (
          <p className="admin-muted">Loading bookings…</p>
        ) : filtered.length === 0 ? (
          <p className="admin-muted">No consultation requests yet.</p>
        ) : (
          <div className="admin-bookings-list">
            {filtered.map((booking) => (
              <article key={booking.id} className="admin-booking-card">
                <div className="admin-booking-card-head">
                  <div>
                    <h3>{booking.subject || 'Consultation request'}</h3>
                    <p className="admin-muted">
                      {booking.name} · {booking.email}
                      {booking.phone ? ` · ${booking.phone}` : ''}
                    </p>
                    <p className="admin-booking-meta">
                      Submitted {formatTimestamp(booking.createdAt)} · Call:{' '}
                      {formatDate(booking.callDate)} at {booking.callTime}
                    </p>
                  </div>
                  <label className="admin-field admin-field--compact">
                    <span>Status</span>
                    <select
                      value={booking.status}
                      onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                    >
                      {BOOKING_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <p className="admin-booking-message">{booking.message}</p>

                <label className="admin-field">
                  <span>Admin notes</span>
                  <textarea
                    rows={2}
                    defaultValue={booking.adminNotes || ''}
                    placeholder="Internal notes…"
                    onBlur={(e) => handleNotesBlur(booking.id, e.target.value)}
                  />
                </label>

                <div className="admin-booking-actions">
                  <button
                    type="button"
                    className="admin-btn admin-btn--primary admin-btn--small"
                    onClick={() => startEventFromBooking(booking)}
                  >
                    Create event from booking
                  </button>
                  {booking.linkedEventId ? (
                    <Link
                      to={`/admin/events/${booking.linkedEventId}`}
                      className="admin-btn admin-btn--ghost admin-btn--small"
                    >
                      View linked event
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
