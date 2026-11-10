"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/database.types";

type MenuItemRow = Database["public"]["Tables"]["menu_items"]["Row"];
type MenuItemUpdate = Database["public"]["Tables"]["menu_items"]["Update"];

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: string;
    category: string;
    image: string;
    status: "available" | "unavailable";
}

interface MenuContextType {
    items: MenuItem[];
    isLoading: boolean;
    addItem: (item: Omit<MenuItem, "id">) => Promise<void>;
    updateItem: (id: number, item: Partial<MenuItem>) => Promise<void>;
    deleteItem: (id: number) => Promise<void>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    const fetchItems = async () => {
        try {
            const { data, error } = await supabase
                .from("menu_items")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;

            if (data) {
                // Map DB snake_case to frontend camelCase if needed, or update types. 
                // Our schema uses snake_case keys like image_url.
                // We need to map them to the MenuItem interface.
                const formattedItems: MenuItem[] = data.map((item: MenuItemRow) => ({
                    id: item.id,
                    name: item.name,
                    description: item.description || "",
                    price: `$${Number(item.price).toFixed(2)}`,
                    category: item.category,
                    image: item.image_url || "",
                    status: item.status as "available" | "unavailable",
                }));
                setItems(formattedItems);
                // Also update local storage for fallback/offline if desired, but prioritize DB
                localStorage.setItem("menuItems", JSON.stringify(formattedItems));
            }
        } catch (error) {
            console.error("Error fetching menu items:", error);
            // Fallback to local storage
            const savedItems = localStorage.getItem("menuItems");
            if (savedItems) {
                try {
                    setItems(JSON.parse(savedItems));
                } catch (e) {
                    console.error("Failed to parse menu items from local storage", e);
                }
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Load from DB on mount
    useEffect(() => {
        fetchItems();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const addItem = async (newItem: Omit<MenuItem, "id">) => {
        // Optimistic update
        const tempId = Date.now();
        const optimisticItem = { ...newItem, id: tempId };
        setItems((prev) => [...prev, optimisticItem]);

        try {
            const { data, error } = await supabase
                .from("menu_items")
                .insert([{
                    name: newItem.name,
                    description: newItem.description,
                    price: parseFloat(newItem.price.replace('$', '')),
                    category: newItem.category,
                    image_url: newItem.image,
                    status: newItem.status
                }])
                .select()
                .single();

            if (error) throw error;

            if (data) {
                // Replace optimistic item with real one
                setItems((prev) => prev.map(item => item.id === tempId ? {
                    id: data.id,
                    name: data.name,
                    description: data.description || "",
                    price: `$${Number(data.price).toFixed(2)}`,
                    category: data.category,
                    image: data.image_url || "",
                    status: data.status as "available" | "unavailable"
                } : item));
            }
        } catch (error) {
            console.error("Error adding item:", error);
            // Revert on error
            setItems((prev) => prev.filter((item) => item.id !== tempId));
        }
    };

    const updateItem = async (id: number, updatedFields: Partial<MenuItem>) => {
        // Optimistic update
        const originalItems = [...items];
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
        );

        try {
            const updates: MenuItemUpdate = {};
            if (updatedFields.name) updates.name = updatedFields.name;
            if (updatedFields.description) updates.description = updatedFields.description;
            if (updatedFields.price) updates.price = parseFloat(updatedFields.price.replace('$', ''));
            if (updatedFields.category) updates.category = updatedFields.category;
            if (updatedFields.image) updates.image_url = updatedFields.image;
            if (updatedFields.status) updates.status = updatedFields.status;

            const { error } = await supabase
                .from("menu_items")
                .update(updates)
                .eq("id", id);

            if (error) throw error;
        } catch (error) {
            console.error("Error updating item:", error);
            // Revert
            setItems(originalItems);
        }
    };

    const deleteItem = async (id: number) => {
        // Optimistic update
        const originalItems = [...items];
        setItems((prev) => prev.filter((item) => item.id !== id));

        try {
            const { error } = await supabase
                .from("menu_items")
                .delete()
                .eq("id", id);

            if (error) throw error;
        } catch (error) {
            console.error("Error deleting item:", error);
            // Revert
            setItems(originalItems);
        }
    };

    return (
        <MenuContext.Provider value={{ items, isLoading, addItem, updateItem, deleteItem }}>
            {children}
        </MenuContext.Provider>
    );
}

export function useMenu() {
    const context = useContext(MenuContext);
    if (context === undefined) {
        throw new Error("useMenu must be used within a MenuProvider");
    }
    return context;
}
