
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useUserAuth } from "../_utils/auth-context";
import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";
import { getItems, addItem } from "../_services/shopping-list-services";


export default function Page() {
  const { user } = useUserAuth();

  const [items, setItems] = useState([]);

  const [selectedItemName, setSelectedItemName] = useState("");

useEffect(() => {
  const loadItems = async () => {
    if (!user) {
      setItems([]);
      return;
    }

    try {
      const items = await getItems(user.uid);
      setItems(items);
    } catch (error) {
      console.error("Error loading items:", error);
    }
  };

  loadItems();
}, [user]);

  const handleAddItem = async (item) => {
  if (!user) return;

  try {
    const { id, ...itemData } = item;

    const newItemId = await addItem(user.uid, itemData);

    const newItem = {
      ...itemData,
      id: newItemId,
    };

    setItems((prevItems) => [...prevItems, newItem]);
  } catch (error) {
    console.error("Error adding item:", error);
  }
};
    const handleItemSelect = (item) => {
    const cleanedName = item.name
      .split(",")[0]
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
      .trim();

    setSelectedItemName(cleanedName);
  };

  if (!user) {
    return (
      <main className="min-h-screen bg-pink-50 p-8 text-center">
        <p className="text-pink-600 text-lg mb-4">
          Please sign in to view your Shopping List.
        </p>

        <Link
          href="/week-10"
          className="text-pink-500 underline"
        >
          Go to Login
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-pink-50 p-8 text-gray-900 flex flex-col items-center">
      <h1 className="mb-6 text-center text-3xl font-bold text-pink-600">
        Shopping List
      </h1>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        <div className="w-full md:w-1/2 max-w-xl">
          <NewItem onAddItem={handleAddItem} />

          <ItemList
            items={items}
            onItemSelect={handleItemSelect}
          />
        </div>

        <div className="w-full md:w-1/2 max-w-xl">
          <MealIdeas ingredient={selectedItemName} />
        </div>
      </div>
    </main>
  );
}
