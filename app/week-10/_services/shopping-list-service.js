import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, query } from "firebase/firestore";

export const getItems = async (userId) => {
  try {
    const itemsRef = collection(db, "users", userId, "items");
    const q = query(itemsRef);
    const snapshot = await getDocs(q);

    const items = [];
    snapshot.forEach((itemDoc) => {
      items.push({ id: itemDoc.id, ...itemDoc.data() });
    });
    return items;
  } catch (error) {
    console.error("Error in getItems: ", error);
    return [];
  }
};

export const addItem = async (userId, item) => {
  try {
    const itemsRef = collection(db, "users", userId, "items");
    const docRef = await addDoc(itemsRef, item);
    return docRef.id;
  } catch (error) {
    console.error("Error in addItem: ", error);
  }
};