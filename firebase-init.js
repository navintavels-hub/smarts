// assets/firebase-init.js
// Shared Firebase initialization for the Smart Civic Portal.
// NOTE: Only Firestore (database) is used here — Firebase Authentication is
// intentionally NOT used, per project requirements. "Login/Register" below
// just read and write plain documents in a "users" collection.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUQKsLu4kbCfkthnKmiUN84Kxc8LXmr_U",
  authDomain: "smart-9ea62.firebaseapp.com",
  projectId: "smart-9ea62",
  storageBucket: "smart-9ea62.firebasestorage.app",
  messagingSenderId: "786284983572",
  appId: "1:786284983572:web:4d42ca2ef152a01d5a7e01",
  measurementId: "G-M2H7D4QT3B",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Re-export the Firestore helpers so every page can import everything
// it needs from this single file.
export {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
};
