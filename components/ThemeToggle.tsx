"use client";

import * as React from "react";
import { Moon, Sun, Laptop } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <div className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-1 dark:border-white/10 dark:bg-zinc-900">
            <button
                onClick={() => setTheme("light")}
                className={`rounded-full p-1.5 transition-colors ${theme === "light"
                        ? "bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                    }`}
                aria-label="Light theme"
            >
                <Sun size={16} />
            </button>
            <button
                onClick={() => setTheme("system")}
                className={`rounded-full p-1.5 transition-colors ${theme === "system"
                        ? "bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                    }`}
                aria-label="System theme"
            >
                <Laptop size={16} />
            </button>
            <button
                onClick={() => setTheme("dark")}
                className={`rounded-full p-1.5 transition-colors ${theme === "dark"
                        ? "bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white"
                        : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                    }`}
                aria-label="Dark theme"
            >
                <Moon size={16} />
            </button>
        </div>
    );
}
