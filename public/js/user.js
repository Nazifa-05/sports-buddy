import { auth, db } from "../firebase/firebaseConfig.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { logAction } from "./logger.js";

const eventList = document.getElementById("eventList");

/* AUTH CHECK */
onAuthStateChanged(auth, user => {
  if (user) {
    loadEvents(user.uid);
  } else {
    window.location.href = "login.html";
  }
});

/* ADD EVENT */
window.addEvent = async function () {
  const sportName = document.getElementById("sportName").value;
  const location = document.getElementById("location").value;
  const time = document.getElementById("time").value;

  const user = auth.currentUser;

  if (!sportName || !location || !time) {
    alert("All fields required");
    return;
  }

  await addDoc(collection(db, "sports"), {
    sportName,
    location,
    time,
    userId: user.uid,
    createdAt: new Date()
  });

  logAction("Sports Event Added", user.email);
  loadEvents(user.uid);
};

/* LOAD EVENTS */
async function loadEvents(userId) {
  eventList.innerHTML = "";

  const q = query(collection(db, "sports"), where("userId", "==", userId));
  const snapshot = await getDocs(q);

  snapshot.forEach(docSnap => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${docSnap.data().sportName} - ${docSnap.data().location}
      <button onclick="deleteEvent('${docSnap.id}')">Delete</button>
    `;
    eventList.appendChild(li);
  });
}

/* DELETE EVENT */
window.deleteEvent = async function (id) {
  await deleteDoc(doc(db, "sports", id));
  logAction("Sports Event Deleted", auth.currentUser.email);
  loadEvents(auth.currentUser.uid);
};
