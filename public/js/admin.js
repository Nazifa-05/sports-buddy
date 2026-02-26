import { auth, db } from "../firebase/firebaseConfig.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { logAction } from "./logger.js";

/* AUTH CHECK */
onAuthStateChanged(auth, user => {
  if (user) {
    loadAllEvents();
  } else {
    window.location.href = "admin.html";
  }
});

/* ADD CATEGORY */
window.addCategory = async function () {
  const category = document.getElementById("category").value;
  await addDoc(collection(db, "categories"), { name: category });
  logAction("Category Added", auth.currentUser.email);
  alert("Category Added");
};

/* ADD CITY */
window.addCity = async function () {
  const city = document.getElementById("city").value;
  await addDoc(collection(db, "cities"), { name: city });
  logAction("City Added", auth.currentUser.email);
  alert("City Added");
};

/* ADD AREA */
window.addArea = async function () {
  const area = document.getElementById("area").value;
  await addDoc(collection(db, "areas"), { name: area });
  logAction("Area Added", auth.currentUser.email);
  alert("Area Added");
};

/* LOAD ALL EVENTS */
async function loadAllEvents() {
  const list = document.getElementById("allEvents");
  list.innerHTML = "";

  const snapshot = await getDocs(collection(db, "sports"));
  snapshot.forEach(docSnap => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${docSnap.data().sportName} - ${docSnap.data().location}
      <button onclick="deleteEvent('${docSnap.id}')">Delete</button>
    `;
    list.appendChild(li);
  });
}

/* DELETE EVENT */
window.deleteEvent = async function (id) {
  await deleteDoc(doc(db, "sports", id));
  logAction("Admin Deleted Sports Event", auth.currentUser.email);
  loadAllEvents();
};
