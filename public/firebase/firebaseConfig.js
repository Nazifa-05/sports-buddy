import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA7lMCKaCWUkL6NUwqmGA4k4gU2n29vuRw",
  authDomain: "sports-buddy-f76c6.firebaseapp.com",
  projectId: "sports-buddy-f76c6",
  storageBucket: "sports-buddy-f76c6.firebasestorage.app",
  messagingSenderId: "G-F0T149JRWF",
  appId: "1:566995880901:web:2dcc5c6d8ae80641fd99ac"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
