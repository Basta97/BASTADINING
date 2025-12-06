"use client";

import { Calendar, Clock, Users, Mail, Phone, MapPin } from "lucide-react";

export function ContactForm() {
    return (
        <div className="grid gap-12 lg:grid-cols-2">
            {/* Reservation Form */}
            <div className="rounded-2xl border border-zinc-200 bg-white/50 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/50">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">Reserve a Table</h2>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
                                <input
                                    type="date"
                                    className="w-full rounded-lg border border-zinc-200 bg-white/50 pl-10 pr-4 py-3 text-black focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Time</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
                                <input
                                    type="time"
                                    className="w-full rounded-lg border border-zinc-200 bg-white/50 pl-10 pr-4 py-3 text-black focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Guests</label>
                        <div className="relative">
                            <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
                            <select className="w-full appearance-none rounded-lg border border-zinc-200 bg-white/50 pl-10 pr-4 py-3 text-black focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white">
                                <option>2 People</option>
                                <option>3 People</option>
                                <option>4 People</option>
                                <option>5+ People</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Special Requests</label>
                        <textarea
                            rows={4}
                            placeholder="Allergies, special occasions..."
                            className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-amber-500 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
                    >
                        Confirm Reservation
                    </button>
                </form>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col justify-center space-y-8">
                <div>
                    <h2 className="mb-6 text-3xl font-bold text-black dark:text-white">Get in Touch</h2>
                    <p className="text-zinc-600 dark:text-zinc-400">
                        Have a question or need to make a large group booking?
                        Contact us directly or fill out the form.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-black dark:text-white">Phone</h3>
                            <p className="text-zinc-600 dark:text-zinc-400">+20 2 2461 9999</p>
                            <p className="text-sm text-zinc-500">Mon-Sun from 12pm to 1am</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
                            <Mail className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-black dark:text-white">Email</h3>
                            <p className="text-zinc-600 dark:text-zinc-400">reservations@luxedining.eg</p>
                            <p className="text-sm text-zinc-500">Online support 24/7</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-black dark:text-white">Location</h3>
                            <p className="text-zinc-600 dark:text-zinc-400">Nile City Towers, Corniche El Nil, Cairo</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
