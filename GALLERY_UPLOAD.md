# Gallery — Firebase Storage Setup

Gallery photos are stored in **Firebase Storage** and listed in **Firestore**. The website loads image URLs at runtime instead of bundling 50MB+ of photos into every deploy.

## One-time setup

### 1. Enable Storage

Firebase Console → **Build → Storage → Get started** (if not already enabled).

### 2. Service account key (for upload script)

1. Firebase Console → **Project settings → Service accounts**
2. **Generate new private key**
3. Save the JSON file as:

   `scripts/serviceAccountKey.json`

   (This file is gitignored — never commit it.)

### 3. Upload photos

From the project folder:

```bash
npm install
npm run upload-gallery
```

This uploads everything from `src/assets/wedding`, `baby shower`, `centerpieces`, etc. to Storage and writes metadata to Firestore `gallerySections`.

### 4. Deploy rules + site

```bash
npm run deploy
```

This deploys Hosting, Firestore rules, and Storage rules.

## How it works

| Piece | Purpose |
|-------|---------|
| **Storage** `gallery/{section}/{filename}` | Actual image files |
| **Firestore** `gallerySections/{id}` | Section title, sort order, cover image, image list |
| **Website** | Fetches Firestore once, lazy-loads images from Storage URLs |

## What stays local (small files)

- Logo (`rmlogo.jpeg`)
- Hero background (`centerpieces_1.jpeg`)
- Rashmi profile + vision section photo

## Adding new photos later

1. Add files to the matching folder under `src/assets/`
2. Run `npm run upload-gallery` again (merges/updates Firestore)
3. Run `npm run deploy:hosting` (code-only deploy; photos are already in Storage)

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run upload-gallery` | Upload assets → Firebase Storage + Firestore |
| `npm run deploy` | Build + deploy hosting, Firestore rules, Storage rules |
| `npm run deploy:hosting` | Build + deploy site only (fast updates) |
