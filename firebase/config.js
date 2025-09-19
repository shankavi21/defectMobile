// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";       // for Authentication
import { getFirestore } from "firebase/firestore"; // for Firestore DB

// Firebase configuration (same as web)
const firebaseConfig = {
  apiKey: "AIzaSyC6l5vwecNqmikMWsw4ifb-xr81GS9fDaI",
  authDomain: "defecttracker-1b999.firebaseapp.com",
  projectId: "defecttracker-1b999",
  storageBucket: "defecttracker-1b999.appspot.com",
  messagingSenderId: "117761253529",
  appId: "1:117761253529:web:2d3cbb7762fbb43e109808"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
