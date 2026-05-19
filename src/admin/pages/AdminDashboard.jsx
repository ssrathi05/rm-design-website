import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { listBookings } from '../services/bookingsService.js';
import { listEvents } from '../services/eventsService.js';
import { listTransactions, sumExpenses } from '../services/transactionsService.js';
import { formatCurrency, formatDate } from '../utils.js';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [eventRows, transactionRows, bookingRows] = await Promise.all([
          listEvents(),
          listTransactions(),
          listBookings(),
        ]);
        if (!cancelled) {
          setEvents(eventRows);
          setTransactions(transactionRows);
          setBookings(bookingRows);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Could not load dashboard data.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(() => {
    const active = events.filter((e) => e.status !== 'cancelled');
    const revenue = active.reduce((sum, e) => sum + (e.totalPrice || 0), 0);
    const expenses = sumExpenses(transactions);
    const upcoming = active
      .filter((e) => e.date && e.date >= new Date().toISOString().slice(0, 10))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);

    const newBookings = bookings.filter((b) => b.status === 'new');

    return {
      eventCount: events.length,
      newBookingCount: newBookings.length,
      revenue,
      expenses,
      profit: revenue - expenses,
      upcoming,
      newBookings: newBookings.slice(0, 5),
    };
  }, [events, transactions, bookings]);

  if (loading) return <p className="admin-muted">Loading dashboard…</p>;
  if (error) return <p className="admin-alert admin-alert--error">{error}</p>;

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <h1>Dashboard</h1>
        <p className="admin-muted">Overview of events and manual expenses.</p>
      </header>

      <div className="admin-stat-grid admin-stat-grid--5">
        <article className="admin-stat-card">
          <span className="admin-stat-label">New bookings</span>
          <strong className="admin-stat-value">{stats.newBookingCount}</strong>
        </article>
        <article className="admin-stat-card">
          <span className="admin-stat-label">Events</span>
          <strong className="admin-stat-value">{stats.eventCount}</strong>
        </article>
        <article className="admin-stat-card">
          <span className="admin-stat-label">Revenue (booked)</span>
          <strong className="admin-stat-value">{formatCurrency(stats.revenue)}</strong>
        </article>
        <article className="admin-stat-card">
          <span className="admin-stat-label">Expenses</span>
          <strong className="admin-stat-value">{formatCurrency(stats.expenses)}</strong>
        </article>
        <article className="admin-stat-card admin-stat-card--highlight">
          <span className="admin-stat-label">Est. profit</span>
          <strong className="admin-stat-value">{formatCurrency(stats.profit)}</strong>
        </article>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2>New consultation requests</h2>
          <Link to="/admin/bookings" className="admin-btn admin-btn--small">
            View all
          </Link>
        </div>
        {stats.newBookings.length === 0 ? (
          <p className="admin-muted">No new bookings right now.</p>
        ) : (
          <ul className="admin-list">
            {stats.newBookings.map((b) => (
              <li key={b.id}>
                <Link to="/admin/bookings" className="admin-list-link">
                  <span>
                    <strong>{b.subject || b.name}</strong>
                    <span className="admin-list-sub">{b.email}</span>
                  </span>
                  <span className="admin-list-meta">{formatDate(b.callDate)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <h2>Upcoming events</h2>
          <Link to="/admin/events" className="admin-btn admin-btn--small">
            View all
          </Link>
        </div>
        {stats.upcoming.length === 0 ? (
          <p className="admin-muted">No upcoming events scheduled.</p>
        ) : (
          <ul className="admin-list">
            {stats.upcoming.map((event) => (
              <li key={event.id}>
                <Link to={`/admin/events/${event.id}`} className="admin-list-link">
                  <span>
                    <strong>{event.eventName}</strong>
                    <span className="admin-list-sub">{event.clientName}</span>
                  </span>
                  <span className="admin-list-meta">{formatDate(event.date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
