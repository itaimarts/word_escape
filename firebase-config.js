/**
 * Firebase Web App configuration for resilient Firestore multiplayer.
 *
 * Leave FIREBASE_CONFIG as `null` to use the built-in serverless PeerJS WebRTC fallback.
 * Once you paste your Firebase web config below, the game automatically switches to
 * Firebase Firestore + Anonymous Auth (survives phone sleep/refreshes and strict mobile NATs).
 *
 * Security note: This client config is designed to be public in a GitHub repo when paired with:
 *   1. Firebase Spark (Free) plan (no billing card attached)
 *   2. The schema-validated security rules in `firestore.rules`
 *   3. HTTP referrer restriction (`https://itaimarts.github.io/*`) on the Web API key
 */
window.FIREBASE_CONFIG = null;

/* Example — replace `window.FIREBASE_CONFIG = null;` above with your real config:
window.FIREBASE_CONFIG = {
    apiKey: "AIzaSy...",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project",
    storageBucket: "your-project.firebasestorage.app",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};
*/
