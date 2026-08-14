/**
 * Reorder gallerySections images newest-first using local file mtimes.
 * Does not re-upload files.
 *
 * Run: node scripts/reorderGallery.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import admin from 'firebase-admin';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ASSETS = join(ROOT, 'src', 'assets');
const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

const SECTIONS = [
  { id: 'weddings', folder: 'wedding' },
  { id: 'baby-showers', folder: 'baby shower' },
  { id: 'centerpieces', folder: 'centerpieces' },
  { id: 'graduation', folder: 'graduation' },
  { id: 'birthdays', folder: 'birthday' },
  { id: 'south-asian', folder: 'south asain' },
];

const sa = JSON.parse(readFileSync(join(__dirname, 'serviceAccountKey.json'), 'utf8'));
admin.initializeApp({ credential: admin.credential.cert(sa) });
const db = admin.firestore();

for (const section of SECTIONS) {
  const folderPath = join(ASSETS, section.folder);
  if (!existsSync(folderPath)) {
    console.log(`skip missing folder: ${section.id}`);
    continue;
  }

  const files = readdirSync(folderPath)
    .filter((name) => IMAGE_EXT.test(name))
    .map((name) => ({
      name,
      mtimeMs: statSync(join(folderPath, name)).mtimeMs,
    }))
    .sort((a, b) => {
      if (b.mtimeMs !== a.mtimeMs) return b.mtimeMs - a.mtimeMs;
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });

  const ref = db.collection('gallerySections').doc(section.id);
  const snap = await ref.get();
  if (!snap.exists) {
    console.log(`skip no firestore doc: ${section.id}`);
    continue;
  }

  const data = snap.data();
  const byName = new Map((data.images || []).map((img) => [img.filename, img]));
  const images = [];

  for (let i = 0; i < files.length; i += 1) {
    const { name, mtimeMs } = files[i];
    const existing = byName.get(name);
    if (!existing) {
      console.log(`  warn missing in firestore: ${section.id} / ${name}`);
      continue;
    }
    images.push({ ...existing, sortOrder: i });
    const when = new Date(mtimeMs).toISOString().slice(0, 10);
    if (i < 5) console.log(`  ${i + 1}. ${name} (${when})`);
  }

  for (const img of data.images || []) {
    if (!images.some((x) => x.filename === img.filename)) {
      images.push({ ...img, sortOrder: images.length });
      console.log(`  kept firestore-only: ${img.filename}`);
    }
  }

  await ref.set(
    { images, updatedAt: admin.firestore.FieldValue.serverTimestamp() },
    { merge: true },
  );
  console.log(`✓ ${section.id}: ${images.length} images\n`);
}

console.log('Done — newest photos are now first in each section.');
