// Firebase Modular SDK v13.4.0
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// إعدادات مشروع فايربيز الخاص بك
const firebaseConfig = {
  apiKey: "AIzaSyCSPLQnO0InlZz_uYEP8YK0AKXEY6wzwSU",
  authDomain: "abdullah-ab626.firebaseapp.com",
  projectId: "abdullah-ab626",
  storageBucket: "abdullah-ab626.firebasestorage.app",
  messagingSenderId: "138752551592",
  appId: "1:138752551592:web:d17a673fc126055d18b09d",
  measurementId: "G-P232S61C2X"
};

// تهيئة تطبيق فايربيز وقاعدة بيانات Firestore
let app = null;
let analytics = null;
let db = null;
let isFirebaseOnline = false;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  if (typeof window !== "undefined") {
    try {
      analytics = getAnalytics(app);
    } catch (e) {
      console.warn("Firebase Analytics could not be initialized in this environment:", e);
    }
  }
  isFirebaseOnline = true;
  console.log("✅ Firebase initialized successfully with Firestore.");
} catch (error) {
  console.error("❌ Firebase initialization error:", error);
  isFirebaseOnline = false;
}

export { 
  app, 
  db, 
  analytics, 
  isFirebaseOnline,
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
};
