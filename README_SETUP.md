# Vrgavran Farm – Firebase + Android PWA starter

## Included
- English/Marathi toggle
- Yellow/white/black design
- Product catalog (seed product data shown until Firestore products are added)
- Cart and checkout
- Free delivery label
- Firestore order creation
- WhatsApp order handoff to `+91 8623005595`
- Admin sign-in UI and order status dashboard
- Firestore rules: public product reads, public order creation, admin-only order reads/updates and product writes
- PWA manifest and service worker for Android home-screen installation

## Important status
This is a deployable starter project, not yet a live service. Firebase configuration and admin claim must be completed before orders/admin work. Do not advertise it as live until tested.

## A. Firebase setup
1. Create a Firebase project at https://console.firebase.google.com/
2. Add a Web App and copy its config into `firebase-config.js`.
3. Enable Authentication > Sign-in method > Email/Password.
4. In Authentication > Users, create `riyajkurehi88@gmail.com` with a strong password.
5. Create Firestore Database.
6. Open Firestore Rules and publish the contents of `firestore.rules`.
7. In Firestore, create collection `products`. Add documents with fields:
   - `nameEn` (string), `nameMr` (string), `category` (string: chicken/eggs/chicks)
   - `price` (number; use 0 only if you want a free item, or set a real price)
   - `unit` (string), `emoji` (string), `stock` (number)
   - `descriptionEn` (string), `descriptionMr` (string)
   Seed price suggestions from previous discussions: Gavran chicks ₹60/chick, Black Australorp chicks ₹40/chick, eggs ₹15/egg. Confirm all prices before publishing. Fresh chicken price is not set yet.
8. Grant admin custom claim (see section B).
9. Deploy this folder to the GitHub repository and enable GitHub Pages.

## B. Grant admin role securely
Firestore rules check the Firebase custom claim `admin: true`; merely knowing the admin email is not enough.
1. In Firebase Project Settings > Service Accounts, generate a private service account key. Keep it on your own computer. NEVER upload it to GitHub or share it in chat.
2. Download Node.js on your computer.
3. Copy `set-admin-claim.js` and `package-admin.json` into a private local folder. Rename `package-admin.json` to `package.json`.
4. Put the downloaded key in that folder named `serviceAccountKey.json`.
5. Run in terminal:
   `npm install`
   `npm run grant-admin`
6. Delete the service-account JSON from the folder when done and store it securely offline.
7. Sign out and sign back in to the app to refresh the admin token.

## C. GitHub Pages
1. Upload all files in this folder to the ROOT of your existing repository (not inside an extra nested folder).
2. Commit to the `main` branch.
3. Repository > Settings > Pages > Deploy from a branch > `main` > `/ (root)` > Save.
4. Wait for the Pages deployment. Open the published HTTPS URL.
5. Add the exact published domain to Firebase Authentication > Settings > Authorized domains.

## D. Android installation
1. Open the HTTPS GitHub Pages URL in Chrome on Android.
2. Use Chrome menu > Install app (or Add to Home screen).
3. Launch Vrgavran Farm from the home screen. The app requires internet for live Firestore data and order submission.

## E. Security and production checks
- Do not publish service account keys, admin passwords, private tokens or customer exports.
- Public order creation is rate-limit-free in this starter. Before a public launch, add App Check, abuse protection, order validation on a trusted backend, and verify pricing server-side. Client-side totals must not be trusted for payment.
- Orders are visible only to admins in this version. Customer self-service tracking and payment integration are not yet implemented.
- Firestore rules validate basic order shape but do not validate stock or authoritative prices. Admin should verify each order before confirming.
- Firebase free quotas can change and overages may be billed. Set budget alerts and review usage.
- GitHub Pages hosts static files; it does not host a secure server or database.
