import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDexACOoSnKaqwx-pERqRNKd-64DMVcRs4",
  authDomain: "likhit-365e8.firebaseapp.com",
  projectId: "likhit-365e8",
  storageBucket: "likhit-365e8.firebasestorage.app",
  messagingSenderId: "755557672673",
  appId: "1:755557672673:web:2a557f41e1e665598539a0",
  measurementId: "G-L9QEEEJGRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
