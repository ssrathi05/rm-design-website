/**
 * One-time (or repeat) upload of local gallery assets → Firebase Storage + Firestore.
 *
 * Prerequisites:
 * 1. Firebase Console → Project settings → Service accounts → Generate new private key
 * 2. Save as scripts/serviceAccountKey.json (gitignored)
 * 3. .env must include VITE_FIREBASE_STORAGE_BUCKET
 *
 * Run: npm run upload-gallery
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'fs';
import { basename, dirname, join } from 'path';
import { fileURLToPath } from 'url';
import admin from 'firebase-admin';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ASSETS = join(ROOT, 'src', 'assets');

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

const SECTIONS = [
  { id: 'weddings', title: 'Weddings', folder: 'wedding', sortOrder: 0 },
  { id: 'baby-showers', title: 'Baby Showers', folder: 'baby shower', sortOrder: 1 },
  { id: 'centerpieces', title: 'Centerpieces', folder: 'centerpieces', sortOrder: 2 },
  { id: 'graduation', title: 'Graduation', folder: 'graduation', sortOrder: 3 },
  {
    id: 'birthdays',
    title: 'Birthdays',
    folder: 'birthday',
    sortOrder: 4,
    coverFile: 'photo-output.jpeg',
  },
  { id: 'south-asian', title: 'South Asian', folder: 'south asain', sortOrder: 5 },
];

function loadEnv() {
  const envPath = join(ROOT, '.env');
  if (!existsSync(envPath)) return {};
  return Object.fromEntries(
    readFileSync(envPath, 'utf8')
      .split('\n')
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const idx = line.indexOf('=');
        if (idx === -1) return [line.trim(), ''];
        return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
      }),
  );
}

function altFromFilename(filename) {
  const base = filename.replace(/\.[^.]+$/i, '').replace(/[-_]/g, ' ');
  return `RM Designs event decor — ${base}`;
}

function contentType(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

async function resolveStorageBucket(projectId, preferredBucket) {
  const candidates = [
    preferredBucket,
    `${projectId}.firebasestorage.app`,
    `${projectId}.appspot.com`,
  ].filter(Boolean);

  const tried = [...new Set(candidates)];

  for (const name of tried) {
    const bucket = admin.storage().bucket(name);
    const [exists] = await bucket.exists();
    if (exists) {
      return { bucket, name };
    }
  }

  console.error(
    '\nFirebase Storage bucket not found.\n\n' +
      'Enable Storage first:\n' +
      '  1. Open https://console.firebase.google.com/project/rmdesigns-5cdfd/storage\n' +
      '  2. Click "Get started"\n' +
      '  3. Choose a location (e.g. us-central1) and finish setup\n' +
      '  4. Run npm run upload-gallery again\n\n' +
      `Buckets tried: ${tried.join(', ')}\n`,
  );
  process.exit(1);
}

function initFirebaseAdmin() {
  const keyPath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS || join(__dirname, 'serviceAccountKey.json');

  if (!existsSync(keyPath)) {
    console.error(
      '\nMissing service account key.\n' +
        'Download from Firebase Console → Project settings → Service accounts → Generate new private key\n' +
        `Save as: ${join(__dirname, 'serviceAccountKey.json')}\n`,
    );
    process.exit(1);
  }

  const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf8'));

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });

  return serviceAccount;
}

async function initFirebase() {
  const env = loadEnv();
  const serviceAccount = initFirebaseAdmin();
  const preferredBucket =
    env.VITE_FIREBASE_STORAGE_BUCKET ||
    process.env.VITE_FIREBASE_STORAGE_BUCKET ||
    `${serviceAccount.project_id}.firebasestorage.app`;

  const { bucket, name: storageBucket } = await resolveStorageBucket(
    serviceAccount.project_id,
    preferredBucket,
  );

  return { bucket, db: admin.firestore(), storageBucket };
}

async function uploadFile(bucket, localPath, storagePath) {
  const filename = basename(localPath);
  await bucket.upload(localPath, {
    destination: storagePath,
    metadata: {
      contentType: contentType(filename),
      cacheControl: 'public, max-age=31536000',
    },
  });
}

async function uploadSection(bucket, section) {
  const folderPath = join(ASSETS, section.folder);
  if (!existsSync(folderPath)) {
    console.warn(`  Skipping ${section.title}: folder not found (${section.folder})`);
    return null;
  }

  // Newest files first so recent shoots appear at the top of each section.
  const files = readdirSync(folderPath)
    .filter((name) => IMAGE_EXT.test(name))
    .sort((a, b) => {
      const aTime = statSync(join(folderPath, a)).mtimeMs;
      const bTime = statSync(join(folderPath, b)).mtimeMs;
      if (bTime !== aTime) return bTime - aTime;
      return a.localeCompare(b, undefined, { numeric: true });
    });

  if (files.length === 0) {
    console.warn(`  Skipping ${section.title}: no images in folder`);
    return null;
  }

  console.log(`\n${section.title} (${files.length} images)`);

  const images = [];
  let coverStoragePath = null;

  for (let i = 0; i < files.length; i += 1) {
    const filename = files[i];
    const localPath = join(folderPath, filename);
    const storagePath = `gallery/${section.id}/${filename}`;

    process.stdout.write(`  ↑ ${filename} ... `);
    await uploadFile(bucket, localPath, storagePath);
    process.stdout.write('done\n');

    if (section.coverFile && filename === section.coverFile) {
      coverStoragePath = storagePath;
    } else if (!section.coverFile && /cover/i.test(filename)) {
      coverStoragePath = storagePath;
    }

    images.push({
      storagePath,
      filename,
      alt: altFromFilename(filename),
      sortOrder: i,
    });
  }

  if (!coverStoragePath) {
    coverStoragePath = images[0].storagePath;
  }

  return {
    id: section.id,
    data: {
      title: section.title,
      sortOrder: section.sortOrder,
      coverStoragePath,
      images,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    },
  };
}

async function main() {
  console.log('RM Designs — gallery upload to Firebase\n');

  const { bucket, db, storageBucket } = await initFirebase();
  console.log(`Storage bucket: ${storageBucket}`);

  const results = [];
  for (const section of SECTIONS) {
    const result = await uploadSection(bucket, section);
    if (result) results.push(result);
  }

  console.log('\nWriting Firestore gallerySections...');
  for (const { id, data } of results) {
    await db.collection('gallerySections').doc(id).set(data, { merge: true });
    console.log(`  ✓ gallerySections/${id}`);
  }

  console.log(`\nDone — uploaded ${results.length} sections.`);
  console.log('Deploy rules if needed: npx firebase-tools deploy --only firestore,storage');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
