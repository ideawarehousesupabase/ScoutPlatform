import { c as collection, g as getDocs, q as query, w as where, a as addDoc, b as getFirestore, s as serverTimestamp } from "../_libs/firebase__firestore.mjs";
import "../_libs/firebase.mjs";
import { c as getApps, g as getApp, i as initializeApp } from "../_libs/firebase__app.mjs";
const firebaseConfig = {
  apiKey: "AIzaSyB1tixczX9eLxEstX_u10fH_wWghqDt2M8",
  authDomain: "scoutplatform-999e3.firebaseapp.com",
  projectId: "scoutplatform-999e3",
  storageBucket: "scoutplatform-999e3.firebasestorage.app",
  messagingSenderId: "437161528344",
  appId: "1:437161528344:web:4a983ff1eff6cf434ec76d",
  measurementId: "G-JQMBHJ97GB"
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const SESSION_KEY = "scout_session";
async function signup(name, email, password) {
  const usersRef = collection(db, "users");
  const existing = await getDocs(query(usersRef, where("email", "==", email)));
  if (!existing.empty) {
    throw new Error("An account with this email already exists.");
  }
  const docRef = await addDoc(usersRef, {
    name,
    email,
    password,
    createdAt: serverTimestamp()
  });
  const user = { id: docRef.id, name, email };
  saveSession(user);
  return user;
}
async function login(email, password) {
  const usersRef = collection(db, "users");
  const snap = await getDocs(
    query(usersRef, where("email", "==", email), where("password", "==", password))
  );
  if (snap.empty) throw new Error("Invalid email or password.");
  const doc = snap.docs[0];
  const data = doc.data();
  const user = { id: doc.id, name: data.name, email: data.email };
  saveSession(user);
  return user;
}
function saveSession(user) {
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
}
function getSession() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
export {
  logout as a,
  getSession as g,
  login as l,
  signup as s
};
