import { useState } from 'react';
import { BOOKING_RECIPIENT_EMAIL } from './config/booking.js';
import { submitBooking } from './utils/submitBooking.js';

const EVENT_TYPES = [
  'Wedding',
  'Birthday',
  'Baby Shower',
  'Graduation',
  'Balloon Arrangement',
  'Custom Decor',
  'Other',
];

const GUEST_COUNTS = [
  'Under 25',
  '25–50',
  '50–100',
  '100–200',
  '200+',
];

const BUDGETS = [
  'Under $500',
  '$500–$1,000',
  '$1,000–$2,500',
  '$2,500–$5,000',
  '$5,000+',
];

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  venue: '',
  guestCount: '',
  budget: '',
  colorTheme: '',
  message: '',
};

export default function BookingFormSection() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const fullMessage = [
      `Event type: ${form.eventType}`,
      `Event date: ${form.eventDate}`,
      form.venue ? `Venue: ${form.venue}` : null,
      form.guestCount ? `Guest count: ${form.guestCount}` : null,
      form.budget ? `Budget: ${form.budget}` : null,
      form.colorTheme ? `Color theme / style: ${form.colorTheme}` : null,
      '',
      form.message || '(No additional details provided)',
    ]
      .filter(Boolean)
      .join('\n');

    const subject = `${form.eventType} — ${form.eventDate}`;

    try {
      await submitBooking({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject,
        message: fullMessage,
        callDate: form.eventDate,
        callTime: 'TBD',
        emailSubject: `RM Designs inquiry: ${subject}`,
      });
      setStatus('success');
      setForm(emptyForm);
    } catch (err) {
      setStatus('error');
      const detail =
        err instanceof Error ? err.message : 'We could not send your request.';
      setErrorMessage(
        `${detail} You can also email ${BOOKING_RECIPIENT_EMAIL} or call 412-209-5147.`,
      );
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="booking-section">
        <div className="container booking-section-inner">
          <div className="booking-success">
            <span className="section-sparkle" aria-hidden="true">
              ✨
            </span>
            <h2>Thank You!</h2>
            <p>
              We received your event details and will get back to you within 24 hours.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setStatus('idle')}
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="booking-section">
      <div className="container booking-section-inner">
        <div className="section-header">
          <h2>
            Let&apos;s Make Your Event Unforgettable{' '}
            <span className="section-sparkle" aria-hidden="true">
              ✨
            </span>
          </h2>
          <p>
            Fill out the details below and we will get back to you within 24 hours.
          </p>
        </div>

        <form className="booking-inline-form" onSubmit={handleSubmit}>
          <div className="form-row form-row-2">
            <label className="form-field">
              <span>
                Full Name <em>*</em>
              </span>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                disabled={status === 'submitting'}
              />
            </label>
            <label className="form-field">
              <span>
                Phone <em>*</em>
              </span>
              <input
                type="tel"
                name="phone"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={update('phone')}
                disabled={status === 'submitting'}
              />
            </label>
          </div>

          <label className="form-field">
            <span>
              Email <em>*</em>
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              disabled={status === 'submitting'}
            />
          </label>

          <div className="form-row form-row-2">
            <label className="form-field">
              <span>
                Event Type <em>*</em>
              </span>
              <select
                name="eventType"
                required
                value={form.eventType}
                onChange={update('eventType')}
                disabled={status === 'submitting'}
              >
                <option value="">Select event type</option>
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>
                Event Date <em>*</em>
              </span>
              <input
                type="date"
                name="eventDate"
                required
                value={form.eventDate}
                onChange={update('eventDate')}
                disabled={status === 'submitting'}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Venue Location</span>
            <input
              type="text"
              name="venue"
              placeholder="Event venue or address"
              value={form.venue}
              onChange={update('venue')}
              disabled={status === 'submitting'}
            />
          </label>

          <div className="form-row form-row-2">
            <label className="form-field">
              <span>Estimated Guest Count</span>
              <select
                name="guestCount"
                value={form.guestCount}
                onChange={update('guestCount')}
                disabled={status === 'submitting'}
              >
                <option value="">Select guest count</option>
                {GUEST_COUNTS.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Estimated Budget</span>
              <select
                name="budget"
                value={form.budget}
                onChange={update('budget')}
                disabled={status === 'submitting'}
              >
                <option value="">Select budget</option>
                {BUDGETS.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Color Theme / Style</span>
            <input
              type="text"
              name="colorTheme"
              placeholder="e.g. Sage & gold, dusty rose, boho neutrals…"
              value={form.colorTheme}
              onChange={update('colorTheme')}
              disabled={status === 'submitting'}
            />
          </label>

          <label className="form-field">
            <span>Describe your dream event…</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell us your vision, must-haves, and any inspiration…"
              value={form.message}
              onChange={update('message')}
              disabled={status === 'submitting'}
            />
          </label>

          {status === 'error' ? (
            <div className="form-error-wrap" role="alert">
              <p className="form-error">{errorMessage}</p>
            </div>
          ) : null}

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={status === 'submitting'}
          >
            {status === 'submitting'
              ? 'Sending…'
              : "Let's Create Something Beautiful ✨"}
          </button>
        </form>
      </div>
    </section>
  );
}
