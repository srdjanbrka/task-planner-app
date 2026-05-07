import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot, updateDoc } from "firebase/firestore";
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

// CREATE
export const createContact = async (contactData) => {
  const uid = getUid();
  if (!uid) return;

  try {
    const ref = collection(db, "users", uid, "contacts");
    await addDoc(ref, contactData);
  } catch (error) {
    console.log("Error creating contact:", error.message);
  }
};

// READ ALL
export const getAllContacts = (callback) => {
  const uid = getUid();
  if (!uid) return null;

  const ref = collection(db, "users", uid, "contacts");

  const unsubscribe = onSnapshot(ref, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(data);
  });

  return unsubscribe;
};

// UPDATE
export const updateContact = async (id, newData) => {
  const uid = getUid();
  if (!uid) return;

  try {
    const ref = doc(db, "users", uid, "contacts", id);
    await updateDoc(ref, newData);
  } catch (error) {
    console.log("Error updating contact:", error.message);
  }
};

// DELETE
export const deleteContact = async (id) => {
  const uid = getUid();
  if (!uid) return;

  try {
    const ref = doc(db, "users", uid, "contacts", id);
    await deleteDoc(ref);
  } catch (error) {
    console.log("Error deleting contact:", error.message);
  }
};