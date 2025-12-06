"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ChefHat,
  DollarSign,
  Image as ImageIcon,
} from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  status: "available" | "unavailable";
}

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Items" },
    { id: "starters", name: "Starters" },
    { id: "mains", name: "Mains" },
    { id: "desserts", name: "Desserts" },
    { id: "drinks", name: "Drinks" },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Truffle Arancini",
      description: "Crispy risotto balls with black truffle and mozzarella",
      price: "$14.00",
      category: "starters",
      image:
        "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop",
      status: "available",
    },
    {
      id: 2,
      name: "Pan-Seared Scallops",
      description: "Served with cauliflower purée and crispy pancetta",
      price: "$22.00",
      category: "starters",
      image:
        "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=2070&auto=format&fit=crop",
      status: "available",
    },
    {
      id: 3,
      name: "Wagyu Beef Burger",
      description: "Brioche bun, aged cheddar, caramelized onions, truffle mayo",
      price: "$28.00",
      category: "mains",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop",
      status: "available",
    },
    {
      id: 4,
      name: "Lobster Linguine",
      description: "Fresh pasta, cherry tomatoes, chili, garlic, white wine sauce",
      price: "$34.00",
      category: "mains",
      image:
        "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop",
      status: "available",
    },
    {
      id: 5,
      name: "Chocolate Fondant",
      description: "Warm chocolate cake with vanilla ice cream",
      price: "$12.00",
      category: "desserts",
      image:
        "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=2070&auto=format&fit=crop",
      status: "unavailable",
    },
    {
      id: 6,
      name: "Tiramisu",
      description: "Classic Italian dessert with espresso and mascarpone",
      price: "$10.00",
      category: "desserts",
      image:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=2070&auto=format&fit=crop",
      status: "available",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
            Menu Management
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Add, edit, and manage your restaurant menu items
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
          <Plus size={20} />
          Add New Item
        </button>
      </div>

      {/* Search and Categories */}
      <div className="mb-6 flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search menu items..."
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm text-black placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? "border-amber-500 bg-amber-500 text-black"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-amber-500/50 dark:border-white/10 dark:bg-zinc-950"
          >
            {/* Image */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute right-3 top-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.status === "available"
                      ? "bg-green-500/90 text-white"
                      : "bg-red-500/90 text-white"
                  }`}
                >
                  {item.status === "available" ? "Available" : "Unavailable"}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="mb-2 flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-black dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mb-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                  <ChefHat size={12} />
                  {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600 dark:text-green-400">
                  <DollarSign size={12} />
                  {item.price}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                  <Edit size={16} />
                  Edit
                </button>
                <button className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400 dark:hover:bg-red-900/50">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 bg-zinc-50 py-16 dark:border-white/10 dark:bg-zinc-900">
          <div className="rounded-full bg-amber-500/10 p-4 text-amber-500">
            <ImageIcon size={32} />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-black dark:text-white">
            No items found
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
}
