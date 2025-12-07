"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useMenu } from "@/context/MenuContext";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

const categories = [
    { id: "all", name: "All" },
    { id: "starters", name: "Starters" },
    { id: "mains", name: "Mains" },
    { id: "desserts", name: "Desserts" },
    { id: "drinks", name: "Drinks" },
];

export function Menu() {
    const { addToCart } = useCart();
    const { items } = useMenu();
    const [selectedCategory, setSelectedCategory] = useState("all");

    // Filter items based on availability and category
    const filteredItems = items.filter(item => {
        const isAvailable = item.status === "available";
        const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
        return isAvailable && matchesCategory;
    });

    return (
        <section className="bg-white py-24 dark:bg-zinc-950 transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl">Our Menu</h2>
                    <p className="text-zinc-600 dark:text-zinc-400">Curated dishes for every palate.</p>
                </div>

                {/* Categories */}
                <div className="mb-12 flex flex-wrap justify-center gap-4">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`rounded-full border px-6 py-2 text-sm font-medium transition-colors ${selectedCategory === category.id
                                ? "border-amber-500 bg-amber-500 text-black"
                                : "border-zinc-200 bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                                }`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredItems.map((product) => (
                        <div key={product.id} className="group relative overflow-hidden rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 transition-colors duration-300">
                            <div className="aspect-square w-full overflow-hidden relative">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    fill
                                />
                            </div>
                            <div className="p-6">
                                <div className="mb-2 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-black dark:text-white">{product.name}</h3>
                                    <span className="text-amber-500 font-bold">{product.price}</span>
                                </div>
                                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{product.description}</p>
                                <button
                                    onClick={() => addToCart({
                                        id: product.id,
                                        name: product.name,
                                        price: product.price,
                                        image: product.image
                                    })}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2 text-sm font-semibold text-black transition-colors hover:bg-amber-400"
                                >
                                    <ShoppingBag size={16} />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <div className="text-center text-zinc-500 dark:text-zinc-400 py-12">
                        No items found in this category.
                    </div>
                )}

                <div className="mt-16 text-center">
                    <Link
                        href="/menu"
                        className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-transparent px-8 py-3 text-base font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                    >
                        View Full Menu
                    </Link>
                </div>
            </div>
        </section>
    );
}
