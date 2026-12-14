# צא מזה - משחק המילים החברתי (Word Escape)

A Hebrew social word-guessing game built as a static web app hosted on **GitHub Pages**:
https://itaimarts.github.io/word_escape/

## Features

- **Single-device mode (`מכשיר בודד`)**: Pass one phone/computer between 2–4 teams (works offline too, plus optional live spectator room code).
- **Multi-device rooms (`חדר קבוצות`)**: Create a 4-digit room code or share a direct `?room=XXXX` invite link so each team plays from its own phone with live synced timer, scoreboard, and spectator view.
- **Dual-mode realtime sync**:
  - **Resilient mode (Firebase Firestore + Anonymous Auth):** Survives phone screen lock, page refreshes (auto-rejoin), and strict cellular NATs.
  - **Zero-config fallback (PeerJS WebRTC):** Works automatically out of the box when `firebase-config.js` is left `null`.
- **1,900+ curated Hebrew words** across Family, Classic, Challenging, and Mixed categories, with a synchronized non-repeating deck across turns, devices, refreshes, and rematches.
- **Steal Stations (`תחנות גניבה`) & Last-Word Steal** mechanics with editable end-of-turn review and built-in Web Audio sound effects.
- **Installable Progressive Web App (PWA)**: Install directly to your home screen on Android, iOS/iPadOS, or desktop with app icons, standalone full-screen experience, quick-launch shortcuts, and offline support for single-device play.

## Enabling Resilient Multi-Device Mode (Free Firebase Spark Plan)

The Firebase client config is designed to be public in a GitHub Pages repo when protected by the rules and restrictions below (never commit Admin/service-account keys):

1. **Create a free Firebase project** at https://console.firebase.google.com/ (stay on the **Spark / Free** plan with no credit card so you can never be billed).
2. **Enable Anonymous Authentication:**
   - Go to **Build → Authentication → Sign-in method** → enable **Anonymous**.
3. **Create a Firestore database:**
   - Go to **Build → Firestore Database → Create database** (production mode).
4. **Publish the locked-down security rules:**
   - In **Firestore Database → Rules**, paste the contents of [`firestore.rules`](./firestore.rules) and click **Publish**.
   - These rules require Anonymous Auth, disallow listing rooms, restrict writes to `/rooms/{4-digit-code}`, cap team count/word logs, and only allow the host or active turn controller to update state.
5. **Paste your Web App config into [`firebase-config.js`](./firebase-config.js):**
   - Go to **Project Settings → Your apps → Web (`</>`)**, register a web app, copy the `firebaseConfig` object, and set `window.FIREBASE_CONFIG = { ... };` in `firebase-config.js`.
   - Commit and push to `main` — GitHub Pages updates automatically.
6. **Restrict the browser API key to your GitHub Pages domain (recommended):**
   - In [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials), open your **Browser key (auto created by Firebase)**:
     - **Application restrictions → Websites:** add `https://itaimarts.github.io/*` (and `http://localhost:*` if testing locally).
     - **API restrictions:** limit to **Cloud Firestore API** and **Identity Toolkit API**.

## Running Locally

Open `index.html` directly in your browser, or run any static HTTP server:

```bash
python3 -m http.server 8000
```
