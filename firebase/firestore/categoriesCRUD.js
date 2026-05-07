import {
    addDoc,
    collection,
    getFirestore,
    onSnapshot,
} from "firebase/firestore";

import { auth } from "../config";

const db = getFirestore();

const getUid = () => {
  const user = auth.currentUser;

  if (!user) {
    console.log("Korisnik nije ulogovan.");
    return null;
  }

  return user.uid;
};

// CREATE CATEGORY
export const createCategory = async (categoryData) => {
  const uid = getUid();
  if (!uid) return;

  try {
    const ref = collection(db, "users", uid, "categories");
    await addDoc(ref, categoryData);
  } catch (error) {
    console.log("Error creating category:", error.message);
  }
};

// READ ALL CATEGORIES
export const getAllCategories = (callback) => {
  const uid = getUid();
  if (!uid) return null;

  const ref = collection(db, "users", uid, "categories");

  const unsubscribe = onSnapshot(ref, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(data);
  });

  return unsubscribe;
};