import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { getFirestoreDb } from '../../firebase/config.js';

const COLLECTION = 'events';

function eventsRef() {
  return collection(getFirestoreDb(), COLLECTION);
}

function parseMoney(value) {
  const num = Number.parseFloat(value);
  return Number.isFinite(num) ? num : 0;
}

export function computeBalance(totalPrice, depositPaid) {
  return Math.max(0, parseMoney(totalPrice) - parseMoney(depositPaid));
}

export function normalizeEventPayload(data) {
  const totalPrice = parseMoney(data.totalPrice);
  const depositPaid = parseMoney(data.depositPaid);
  return {
    clientName: data.clientName.trim(),
    eventName: data.eventName.trim(),
    eventType: data.eventType,
    date: data.date,
    location: data.location.trim(),
    totalPrice,
    depositPaid,
    balanceRemaining: computeBalance(totalPrice, depositPaid),
    status: data.status,
    notes: data.notes.trim(),
  };
}

export async function listEvents() {
  const q = query(eventsRef(), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getEvent(id) {
  const ref = doc(getFirestoreDb(), COLLECTION, id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createEvent(data) {
  const payload = normalizeEventPayload(data);
  const ref = await addDoc(eventsRef(), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateEvent(id, data) {
  const ref = doc(getFirestoreDb(), COLLECTION, id);
  const payload = normalizeEventPayload(data);
  await updateDoc(ref, {
    ...payload,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteEvent(id) {
  await deleteDoc(doc(getFirestoreDb(), COLLECTION, id));
}
