import { useEffect, useId, useState } from 'react';
import { BOOKING_RECIPIENT_EMAIL, CALL_TIME_SLOTS } from './config/booking.js';
import { submitBooking } from './utils/submitBooking.js';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  callDate: '',
  callTime: '',
};

function todayIsoDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatCallDate(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BookingModal({ isOpen, onClose }) {
  const titleId = useId();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape' && status !== 'submitting') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose, status]);

  useEffect(() => {
    if (!isOpen) {
      setForm(emptyForm);
      setStatus('idle');
      setErrorMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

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

    const callSummary = `${formatCallDate(form.callDate)} at ${form.callTime}`;
    const fullMessage = [
      `Preferred consultation call: ${callSummary}`,
      form.phone ? `Phone: ${form.phone}` : null,
      '',
      form.message || '(No additional message)',
    ]
      .filter(Boolean)
      .join('\n');

    const emailSubject = form.subject
      ? `RM Designs booking: ${form.subject}`
      : `RM Designs booking from ${form.name}`;

    try {
      await submitBooking({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject || 'RM Designs — consultation request',
        message: fullMessage,
        callDate: form.callDate,
        callTime: form.callTime,
        emailSubject,
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      const detail =
        err instanceof Error
          ? err.message
          : 'We could not send your request.';
      setErrorMessage(
        `${detail} You can also email ${BOOKING_RECIPIENT_EMAIL} or call 412-209-5147.`,
      );
    }
  };

  return (
    <div
      className="booking-modal-overlay"
      role="presentation"
      onClick={status === 'submitting' ? undefined : onClose}
    >
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="booking-modal-close"
          onClick={onClose}
          disabled={status === 'submitting'}
          aria-label="Close booking form"
        >
          ×
        </button>

        {status === 'success' ? (
          <div className="booking-modal-success">
            <p className="eyebrow">Request sent</p>
            <h2 id={titleId}>Thank you!</h2>
            <p>
              We received your consultation request and will reach out to confirm your
              call time soon.
            </p>
            <button type="button" className="primary-button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <header className="booking-modal-header">
              <p className="eyebrow">Free consultation</p>
              <h2 id={titleId}>Book a call</h2>
              <p className="booking-modal-lead">
                Share your event details and pick a time that works for you. We&apos;ll
                email you to confirm.
              </p>
            </header>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-form-row booking-form-row--2">
                <label className="booking-field">
                  <span>Name</span>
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
                <label className="booking-field">
                  <span>Email</span>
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
              </div>

              <label className="booking-field">
                <span>Phone (optional)</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  disabled={status === 'submitting'}
                />
              </label>

              <label className="booking-field">
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="e.g. Baby shower decor — June"
                  value={form.subject}
                  onChange={update('subject')}
                  disabled={status === 'submitting'}
                />
              </label>

              <fieldset className="booking-schedule">
                <legend>Preferred call time</legend>
                <div className="booking-form-row booking-form-row--2">
                  <label className="booking-field">
                    <span>Date</span>
                    <input
                      type="date"
                      name="callDate"
                      required
                      min={todayIsoDate()}
                      value={form.callDate}
                      onChange={update('callDate')}
                      disabled={status === 'submitting'}
                    />
                  </label>
                  <label className="booking-field">
                    <span>Time</span>
                    <select
                      name="callTime"
                      required
                      value={form.callTime}
                      onChange={update('callTime')}
                      disabled={status === 'submitting'}
                    >
                      <option value="">Select a time</option>
                      {CALL_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </fieldset>

              <label className="booking-field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your event, date, colors, and vision…"
                  value={form.message}
                  onChange={update('message')}
                  disabled={status === 'submitting'}
                />
              </label>

              {status === 'error' ? (
                <div className="booking-form-error-wrap" role="alert">
                  <p className="booking-form-error">{errorMessage}</p>
                  <a
                    className="booking-form-mailto"
                    href={`mailto:${BOOKING_RECIPIENT_EMAIL}?subject=${encodeURIComponent(
                      form.subject || 'RM Designs consultation request',
                    )}`}
                  >
                    Open in your email app instead
                  </a>
                </div>
              ) : null}

              <button
                type="submit"
                className="primary-button booking-form-submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending…' : 'Send booking request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

