"use client";
import ItemList from "./item-list";
import NewItem from "./new-item";
import MealIdeas from "./meal-ideas";
import { useState, useEffect } from "react";
import { useUserAuth } from "../_utils/auth-context";
import { getItems, addItem } from "../_services/shopping-list-service";

export default function Page() {
    const { user } = useUserAuth();
    const [items, setItems] = useState([]);
    const [selectedItemName, setSelectedItemName] = useState("");

    async function loadItems() {
        const userItems = await getItems(user.uid);
        setItems(userItems);
    }

    useEffect(() => {
        if (user) loadItems();
    }, [user]);

    const handleAddItem = async (item) => {
        const { id, ...itemData } = item;
        const newId = await addItem(user.uid, itemData);
        setItems((prev) => [...prev, { id: newId, ...itemData }]);
    };

    const handleItemSelect = (item) => {
        setSelectedItemName(
            item.name
                .split(",")[0]
                .replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, "")
                .trim()
        );
    };

    if (!user) return null;

    return (
        <main>
            <div className="flex items-start">
                <div className="w-1/2">
                    <h1 className="text-center text-3xl font-extrabold p-2">
                        Shopping List
                    </h1>
                    <NewItem onAddItem={handleAddItem} />
                    <ItemList items={items} onItemSelect={handleItemSelect} />
                </div>
                <div className="w-1/2 flex justify-center">
                    <MealIdeas ingredient={selectedItemName} />
                </div>
            </div>
        </main>
    )
}