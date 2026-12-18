// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyDOzksEQiczCcj09Q-Uq-r8Ahic3b3o_lg",
  authDomain: "lost-and-found-ea2a7.firebaseapp.com",
  projectId: "lost-and-found-ea2a7",
  storageBucket: "lost-and-found-ea2a7.firebasestorage.app",
  messagingSenderId: "203763864610",
  appId: "1:203763864610:web:f557a6e375450ce99ae67b",
  measurementId: "G-CCDMY7X97H"
};
// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
