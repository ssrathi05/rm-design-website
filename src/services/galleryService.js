import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { getFirestoreDb } from '../firebase/config.js';

let cachedSections = null;
let fetchPromise = null;

export function storagePublicUrl(storagePath) {
  const bucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET;
  if (!bucket || !storagePath) return '';
  return `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodeURIComponent(storagePath)}?alt=media`;
}

function imageFromStoragePath(storagePath, filename = '') {
  const file = filename || storagePath.split('/').pop() || storagePath;
  const base = file.replace(/\.[^.]+$/i, '').replace(/[-_]/g, ' ');
  return {
    src: storagePublicUrl(storagePath),
    storagePath,
    filename: file,
    alt: `RM Designs event decor — ${base}`,
  };
}

function normalizeSection(doc) {
  const data = doc.data();
  const images = (data.images ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((img) => ({
      ...imageFromStoragePath(img.storagePath, img.filename),
      sortOrder: img.sortOrder ?? 0,
    }));

  let cover = null;
  if (data.coverStoragePath) {
    cover = imageFromStoragePath(data.coverStoragePath);
  } else if (images.length > 0) {
    cover = images[0];
  }

  return {
    id: doc.id,
    title: data.title,
    sortOrder: data.sortOrder ?? 0,
    images,
    cover,
  };
}

export async function fetchGallerySections({ force = false } = {}) {
  if (!force && cachedSections) return cachedSections;
  if (!force && fetchPromise) return fetchPromise;

  fetchPromise = (async () => {
    const db = getFirestoreDb();
    const galleryQuery = query(collection(db, 'gallerySections'), orderBy('sortOrder', 'asc'));
    const snapshot = await getDocs(galleryQuery);
    const sections = snapshot.docs.map(normalizeSection);

    cachedSections = sections;
    fetchPromise = null;
    return sections;
  })();

  try {
    return await fetchPromise;
  } catch (error) {
    fetchPromise = null;
    throw error;
  }
}

export function clearGalleryCache() {
  cachedSections = null;
  fetchPromise = null;
}
