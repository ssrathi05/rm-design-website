# Firebase setup for RM Designs admin

## 1. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. **Add project** (e.g. `rm-designs-admin`)
3. Disable Google Analytics if you don't need it

## 2. Register your web app

1. Project overview → **Web** (`</>`)
2. Copy the `firebaseConfig` values into your `.env` file:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 3. Enable Authentication

1. **Build → Authentication → Get started**
2. Enable **Email/Password**
3. **Users → Add user** — create the admin account (email + password)

## 4. Enable Firestore

1. **Build → Firestore Database → Create database**
2. Start in **production mode**
3. **Rules** tab → paste contents of `firestore.rules` from this repo → **Publish**

## 5. Create indexes (if prompted)

If Firestore asks for an index when sorting events by date, click the link in the browser console error to create it automatically.

## 6. Run locally

```bash
npm run dev
```

Open **http://localhost:5173/admin/login** and sign in with the admin user you created.

## Bookings & CSV import

- Public **Book Now** form saves to Firestore collection `bookings` (view under **Admin → Bookings**).
- **Re-publish** `firestore.rules` if you set up Firestore before bookings were added.
- **Transactions → Import from CSV** — use **Download sample CSV** to test expenses before bank sync.

## Deploy

Add the same `VITE_FIREBASE_*` variables to your hosting provider (Netlify/Vercel) and redeploy.

For production, add your live domain under **Authentication → Settings → Authorized domains**.
