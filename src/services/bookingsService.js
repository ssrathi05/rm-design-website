import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getFirestoreDb } from '../firebase/config.js';

const COLLECTION = 'bookings';

export async function createBookingRequest({
  name,
  email,
  phone,
  subject,
  message,
  callDate,
  callTime,
}) {
  const db = getFirestoreDb();
  const ref = await addDoc(collection(db, COLLECTION), {
    name: name.trim(),
    email: email.trim(),
    phone: (phone || '').trim(),
    subject: subject.trim(),
    message: message.trim(),
    callDate,
    callTime,
    status: 'new',
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}
