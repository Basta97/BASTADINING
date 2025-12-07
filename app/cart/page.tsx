"use client";

import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-zinc-50 px-4 text-center dark:bg-black transition-colors duration-300">
                <div className="mb-6 rounded-full bg-zinc-100 p-6 dark:bg-zinc-900">
                    <Trash2 className="h-12 w-12 text-zinc-400" />
                </div>
                <h1 className="mb-2 text-2xl font-bold text-black dark:text-white">
                    Your cart is empty
                </h1>
                <p className="mb-8 text-zinc-600 dark:text-zinc-400">
                    Looks like you haven&apos;t added anything yet.
                </p>
                <Link
                    href="/#menu"
                    className="rounded-full bg-amber-500 px-8 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
                >
                    Browse Menu
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-50 py-20 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="mb-12 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                    Your Order
                </h1>

                <div className="grid gap-12 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="space-y-6">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-900"
                                >
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            className="object-cover"
                                            fill
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between">
                                        <div className="flex justify-between">
                                            <h3 className="font-semibold text-black dark:text-white">
                                                {item.name}
                                            </h3>
                                            <p className="font-bold text-amber-500">{item.price}</p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 rounded-lg bg-zinc-100 px-3 py-1 dark:bg-black">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity - 1)
                                                    }
                                                    className="text-zinc-500 hover:text-black dark:hover:text-white"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="w-4 text-center text-sm font-medium text-black dark:text-white">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity + 1)
                                                    }
                                                    className="text-zinc-500 hover:text-black dark:hover:text-white"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-zinc-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-24 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
                            <h2 className="mb-6 text-xl font-bold text-black dark:text-white">
                                Order Summary
                            </h2>
                            <div className="mb-6 space-y-4 border-b border-zinc-200 pb-6 dark:border-white/10">
                                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                                    <span>Subtotal</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                                    <span>Taxes</span>
                                    <span>${(totalPrice * 0.1).toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="mb-8 flex justify-between text-xl font-bold text-black dark:text-white">
                                <span>Total</span>
                                <span>${(totalPrice * 1.1).toFixed(2)}</span>
                            </div>
                            <button className="group flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-4 font-bold text-black transition-all hover:bg-amber-400">
                                Checkout
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
