import { auth, db } from "../firebase/firebaseConfig.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { logAction } from "./logger.js";

/* USER REGISTER */
window.register = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await setDoc(doc(db, "users", userCred.user.uid), {
      email: email,
      role: "user",
      createdAt: new Date(),
    });

    logAction("User Registered", email);
    alert("Registration Successful! Redirecting to Login...");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  } catch (error) {
    alert(error.message);
  }
};

/* USER LOGIN */
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    logAction("User Logged In", email);
    window.location.href = "dashboard.html";
  } catch (error) {
    alert(error.message);
  }
};

/* ADMIN LOGIN */
window.adminLogin = async function () {
  const email = document.getElementById("adminEmail").value;
  const password = document.getElementById("adminPassword").value;

  try {
    const adminCred = await signInWithEmailAndPassword(auth, email, password);
    const adminDoc = await getDoc(doc(db, "users", adminCred.user.uid));

    if (adminDoc.exists() && adminDoc.data().role === "admin") {
      logAction("Admin Logged In", email);
      alert("Admin Login Success");
      window.location.href = "admin.html";
    } else {
      alert("Not authorized as Admin");
    }

  } catch (error) {
    alert(error.message);
  }
};

/* LOGOUT FUNCTION */
window.logout = async function () {
  try {
    await signOut(auth);
    alert("Logged out successfully");
    window.location.href = "login.html";
  } catch (error) {
    alert(error.message);
  }
};