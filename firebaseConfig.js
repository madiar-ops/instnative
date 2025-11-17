// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAcghHRYAEdQDrJehSsF8NYH6hGtDWEAfo",
  authDomain: "instnative.firebaseapp.com",
  projectId: "instnative",
  storageBucket: "instnative.firebasestorage.app",
  messagingSenderId: "296818848782",
  appId: "1:296818848782:web:71e4d4c0014cf4ec3df85f",
  measurementId: "G-743J8NEPJB"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
