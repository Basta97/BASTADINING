"use client";

import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { login, signup } from "@/app/auth/actions";
import { isDemoMode } from "@/lib/supabase/config";

export function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (formData: FormData) => {
        console.log('Submitting auth form', { isLogin })
        setIsLoading(true);
        setError(null);

        try {
            const action = isLogin ? login : signup;
            const result = await action(formData);

            if (result?.error) {
                setError(result.error);
            }
        } catch {
            setError("An unexpected error occurred");
        } finally {
            setIsLoading(false);
        }
    };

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

            {isDemoMode && (
                <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-300">
                    Demo mode: no Supabase project is connected. Sign in with any email
                    and a password of 6+ characters to explore the dashboard.
                </p>
            )}

            <form className="space-y-4" action={handleSubmit}>
                {!isLogin && (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Full Name</label>
                        <input
                            name="fullName"
                            type="text"
                            placeholder="John Doe"
                            required={!isLogin}
                            className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                        />
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="w-full rounded-lg border border-zinc-200 bg-white/50 px-4 py-3 text-black placeholder-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 dark:border-white/10 dark:bg-black/50 dark:text-white"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Password</label>
                    <div className="relative">
                        <input
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            required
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

                {error && (
                    <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-500 dark:text-red-400">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-6 flex w-full items-center justify-center rounded-lg bg-amber-500 py-3 font-semibold text-black transition-colors hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <Loader2 className="animate-spin" size={20} />
                    ) : (
                        isLogin ? "Sign In" : "Register"
                    )}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                    type="button"
                    onClick={() => {
                        setIsLogin(!isLogin);
                        setError(null);
                    }}
                    className="font-medium text-amber-500 hover:underline"
                >
                    {isLogin ? "Sign up" : "Log in"}
                </button>
            </div>
        </div>
    );
}
