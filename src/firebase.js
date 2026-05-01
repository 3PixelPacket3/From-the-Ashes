import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCMFQ3LgB70E1lcktF_e38xDt9t-AYBhmU",
  authDomain: "from-the-ashes-eb679.firebaseapp.com",
  projectId: "from-the-ashes-eb679",
  storageBucket: "from-the-ashes-eb679.firebasestorage.app",
  messagingSenderId: "23802228315",
  appId: "1:23802228315:web:6e5c6f717d75a4389c997e",
  measurementId: "G-X6JX6G73YE"
};

// Initialize the Firebase Engine
const app = initializeApp(firebaseConfig);

// Export the specific tools we need so other files can use them
export const auth = getAuth(app);
export const db = getFirestore(app);