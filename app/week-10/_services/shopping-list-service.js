import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, query } from "firebase/firestore";

export const getItems = async (userId) => {
  const itemsCollectionRef = collection(db, "users", userId, "items");
  const itemsSnapshot = await getDocs(query(itemsCollectionRef));
  const mappedItems = itemsSnapshot.docs.map((itemDoc) => ({
    ...itemDoc.data(),
    id: itemDoc.id,
  }));
  return mappedItems;
};

export const addItem = async (userId, item) => {
  const itemsCollectionRef = collection(db, "users", userId, "items");
  const docRef = await addDoc(itemsCollectionRef, item);
  return docRef.id;
};