// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as analyticsIsSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCBw4xJy8YlN6Olkmu0liwE2S3TZI8368U",
  authDomain: "store-7799c.firebaseapp.com",
  projectId: "store-7799c",
  storageBucket: "store-7799c.appspot.com",
  messagingSenderId: "949414197570",
  appId: "1:949414197570:web:7c4d92390c59eeb959b0db",
  measurementId: "G-L7Z4ZYGYQR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize Analytics only when supported (browser environment)
export let analytics = null;
if (typeof window !== 'undefined') {
  analyticsIsSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // ignore analytics init errors in unsupported environments
  });
}

export default app;