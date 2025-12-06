"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white/50 p-8 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/50">
            <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-black dark:text-white">
                    {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {isLogin
                        ? "Enter your details to access your account"
                        : "Join us for an exclusive dining experience"}
                </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {!isLogin && (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                        />
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="mt-6 w-full rounded-lg bg-amber-500 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
                >
                    {isLogin ? "Sign In" : "Register"}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="font-medium text-amber-500 hover:underline"
                >
                    {isLogin ? "Sign up" : "Log in"}
                </button>
            </div>
        </div>
    );
}
