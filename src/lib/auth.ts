import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const SESSION_KEY = "scout_session";

export interface ScoutUser {
  id: string;
  name: string;
  email: string;
}

export async function signup(name: string, email: string, password: string): Promise<ScoutUser> {
  const usersRef = collection(db, "users");
  const existing = await getDocs(query(usersRef, where("email", "==", email)));
  if (!existing.empty) {
    throw new Error("An account with this email already exists.");
  }
  const docRef = await addDoc(usersRef, {
    name,
    email,
    password,
    createdAt: serverTimestamp(),
  });
  const user: ScoutUser = { id: docRef.id, name, email };
  saveSession(user);
  return user;
}

export async function login(email: string, password: string): Promise<ScoutUser> {
  const usersRef = collection(db, "users");
  const snap = await getDocs(
    query(usersRef, where("email", "==", email), where("password", "==", password)),
  );
  if (snap.empty) throw new Error("Invalid email or password.");
  const doc = snap.docs[0];
  const data = doc.data();
  const user: ScoutUser = { id: doc.id, name: data.name, email: data.email };
  saveSession(user);
  return user;
}

export function saveSession(user: ScoutUser) {
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
}

export function getSession(): ScoutUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ScoutUser;
  } catch {
    return null;
  }
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
