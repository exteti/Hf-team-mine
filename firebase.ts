import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyB0GjBGfLDHp9EGc93WvVCWwICQ1H-0_Eo",
  authDomain: "hf-team-d23c0.firebaseapp.com",
  projectId: "hf-team-d23c0",
  storageBucket: "hf-team-d23c0.firebasestorage.app",
  messagingSenderId: "775412781612",
  appId: "1:775412781612:web:5409702792ba670ecbf789"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export default app;
