import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getFirestoreDb } from '../../firebase/config.js';

const COLLECTION = 'transactions';

function transactionsRef() {
  return collection(getFirestoreDb(), COLLECTION);
}

function parseAmount(value) {
  const num = Number.parseFloat(value);
  return Number.isFinite(num) ? num : 0;
}

export function normalizeTransactionPayload(data) {
  return {
    merchantName: data.merchantName.trim(),
    amount: parseAmount(data.amount),
    date: data.date,
    category: data.category,
    note: data.note.trim(),
    linkedEventId: data.linkedEventId || null,
  };
}

export async function listTransactions() {
  const q = query(transactionsRef(), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function listTransactionsByEvent(eventId) {
  const q = query(transactionsRef(), where('linkedEventId', '==', eventId));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export async function createTransaction(data) {
  const payload = normalizeTransactionPayload(data);
  const ref = await addDoc(transactionsRef(), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function createTransactionsBatch(rows) {
  const ids = [];
  for (const row of rows) {
    const id = await createTransaction(row);
    ids.push(id);
  }
  return ids;
}

export async function updateTransaction(id, data) {
  const ref = doc(getFirestoreDb(), COLLECTION, id);
  await updateDoc(ref, normalizeTransactionPayload(data));
}

export async function deleteTransaction(id) {
  await deleteDoc(doc(getFirestoreDb(), COLLECTION, id));
}

export function sumExpenses(transactions) {
  return transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
}
