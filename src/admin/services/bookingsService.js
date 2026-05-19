import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { getFirestoreDb } from '../../firebase/config.js';

const COLLECTION = 'bookings';

function bookingsRef() {
  return collection(getFirestoreDb(), COLLECTION);
}

export async function listBookings() {
  try {
    const q = query(bookingsRef(), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    if (err?.code === 'failed-precondition') {
      const snap = await getDocs(bookingsRef());
      return snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() ?? 0;
          const tb = b.createdAt?.toMillis?.() ?? 0;
          return tb - ta;
        });
    }
    throw err;
  }
}

export async function updateBooking(id, patch) {
  const ref = doc(getFirestoreDb(), COLLECTION, id);
  const data = { ...patch, updatedAt: serverTimestamp() };
  if (patch.linkedEventId === null) {
    data.linkedEventId = null;
  }
  await updateDoc(ref, data);
}
