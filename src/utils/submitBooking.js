const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

/**
 * Sends booking requests via Web3Forms (delivers to the email used at web3forms.com).
 * Get a free key: https://web3forms.com — use rashmimaheshwari684@gmail.com
 */
export async function submitBookingEmail({
  name,
  email,
  phone,
  message,
  emailSubject,
}) {
  if (!WEB3FORMS_ACCESS_KEY) {
    throw new Error(
      'Booking email is not set up yet. Create a .env file with VITE_WEB3FORMS_ACCESS_KEY (free at web3forms.com).',
    );
  }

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

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('Could not read the email service response. Please try again.');
  }

  if (!res.ok || !data.success) {
    throw new Error(
      data.message || 'Email could not be sent. Check your Web3Forms access key and try again.',
    );
  }
}
