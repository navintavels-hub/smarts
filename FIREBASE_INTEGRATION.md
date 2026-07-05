# Smart Civic Portal — Firebase (Firestore) Integration

This project now talks to a real Firebase backend for **data storage only**.
Firebase Authentication is **not** used, as requested — "login" and
"register" simply read/write plain documents in a `users` collection in
Firestore, and a small `localStorage` helper (`assets/session.js`) remembers
which user document is "logged in" on the current device.

## What was added

```
assets/
  firebase-init.js   Initializes the Firebase app + Firestore using your config
  api.js             All Firestore reads/writes (users, complaints, notifications, categories)
  session.js         localStorage-based "current user" helper (no Firebase Auth)
```

Every page (`login_page`, `register_page`, `submit_complaint`, `my_complaints`,
`complaint_details`, `citizen_dashboard`, `admin_dashboard`, `staff_dashboard`,
`complaint_categories`, `notifications`, `user_profile`, `settings`) now has
an extra `<script type="module">` block at the bottom that imports from
`../assets/api.js` and `../assets/session.js` and wires the page's real UI to
Firestore instead of the previous hard-coded demo data.

## Firestore data model

- `users` — `{ fullName, email, phone, address, password, role, settings, createdAt }`
- `complaints` — `{ title, category, department, priority, description, location, status, userId, userName, assignedTo, createdAt, updatedAt }`
  - `complaints/{id}/updates` (subcollection) — status-change timeline entries
- `notifications` — `{ userId, title, message, read, createdAt }`
- `categories` — optional, for future admin-managed categories (helpers included in `api.js`, not required by the current UI)

## Important things to know

1. **No Firebase Authentication.** Registration/login just look up a document
   in `users` by email and compare the `password` field in plain text. This
   is fine for a prototype/demo, but **do not use this in production** —
   anyone with Firestore read access (or a leaked API key + open rules) could
   read every password. If you want this to be production-safe later, swap
   this for real Firebase Authentication (email/password) — happy to help
   with that migration when you're ready.
2. **Firestore Security Rules.** The config you gave me is a public, client-safe
   Firebase config (that's normal for web apps), but your Firestore Security
   Rules are what actually protect the data. Right now nothing in this
   project sets rules — make sure your Firestore rules require validation
   before going live, otherwise anyone can read/write any document.
3. **Running it.** Because the pages use ES module `<script type="module">`
   imports, opening `code.html` directly via `file://` will fail in some
   browsers due to CORS. Serve the `stitch_smart_civic_portal` folder with
   any static file server, e.g.:
   ```
   npx serve stitch_smart_civic_portal
   ```
   or Python's `python3 -m http.server` from inside the folder.
4. **File attachments** in `submit_complaint` are stored as file *names* only
   (no actual upload) since only Firestore (not Firebase Storage) was
   requested.
