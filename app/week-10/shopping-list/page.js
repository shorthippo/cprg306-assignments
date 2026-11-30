"use client";
import { useUserAuth } from "../_utils/auth-context";
import ItemList from "./item-list";
import NewItem from "./new-item";
import { useState } from "react";
import { useEffect } from "react";
import MealIdeas from "./meal-ideas";
import { getItems, addItem } from "../_services/shopping-list-service";

export default function Page() {
    const { user } = useUserAuth();
    const [items, setItems] = useState([]);
    const [selectedItemName, setSelectedItemName] = useState("");
    useEffect(() => {
        if (user) {
            getItems(user.uid).then((items) => setItems(items));
        }
    }, [user]);
    function handleAddItem(newItem) {
        if (user) {
            addItem(user.uid, newItem).then((addedItem) => {
                setItems((items) => [...items, addedItem]);
            });
        }
    }
    function handleItemSelect(item) {
        setSelectedItemName(item.name);
    }
    if (!user) {
        return null;
    }

    return (
        <main>
            <h1 className="text-red-500 text-2xl font-bold mb-4">Shopping List</h1>
            <NewItem onAddItem={handleAddItem} />
            <ItemList items={items} onItemSelect={handleItemSelect} />
            <MealIdeas ingredient={selectedItemName} />
        </main>
    );
}