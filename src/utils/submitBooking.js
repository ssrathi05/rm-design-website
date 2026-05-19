import { createBookingRequest } from '../services/bookingsService.js';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

async function submitBookingEmail({ name, email, phone, message, emailSubject }) {
  if (!WEB3FORMS_ACCESS_KEY) return;

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: emailSubject,
      from_name: name,
      name,
      email,
      replyto: email,
      phone: phone || 'Not provided',
      message,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.success) {
    console.warn('Web3Forms email failed:', data.message);
  }
}

/**
 * Saves consultation request to Firestore (admin inbox) and optionally emails a copy.
 */
export async function submitBooking({
  name,
  email,
  phone,
  subject,
  message,
  callDate,
  callTime,
  emailSubject,
}) {
  const emailBody = message;

  await createBookingRequest({
    name,
    email,
    phone,
    subject,
    message: emailBody,
    callDate,
    callTime,
  });

  try {
    await submitBookingEmail({
      name,
      email,
      phone,
      message: emailBody,
      emailSubject,
    });
  } catch {
    // Admin inbox is primary; email is a bonus copy
  }
}
