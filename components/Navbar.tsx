"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  useEffect(() => {
    const handleResizeScroll = () => {
      if (window.innerWidth >= 768 || window.scrollY > 0) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResizeScroll);
    window.addEventListener("scroll", handleResizeScroll);

    return () => {
      window.removeEventListener("resize", handleResizeScroll);
      window.removeEventListener("scroll", handleResizeScroll);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-black/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
            BASTA<span className="text-amber-500">DINING</span>
          </span>
        </Link>
        <div
          id="nav-links"
          className="hidden md:flex items-center gap-8"
        >
          <Link
            href="/"
            className="text-sm font-medium text-zinc-400 transition-colors dark:hover:text-white hover:text-black "
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-zinc-400 transition-colors dark:hover:text-white hover:text-black"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-zinc-400 transition-colors dark:hover:text-white hover:text-black"
          >
            Contact
          </Link>
          <Link
            href="/cart"
            className="text-sm font-medium text-zinc-400 transition-colors dark:hover:text-white hover:text-black "
          >
            cart
          </Link>

          {user ? (
            <Link
              href="/dashboard"
              className="rounded-full bg-amber-500 px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-amber-400"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Sign In
            </Link>
          )}
          <ThemeToggle />
        </div>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-zinc-400 dark:hover:text-white hover:text-black"
          onClick={handleMenuToggle}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "absolute left-0 top-16 w-full overflow-hidden bg-white/95 backdrop-blur-xl transition-all duration-300 ease-in-out dark:bg-black/95 md:hidden border-b border-zinc-200 dark:border-white/10",
          isMenuOpen
            ? "max-h-screen opacity-100 py-8"
            : "max-h-0 opacity-0 py-0",
        )}
      >
        <div className="flex flex-col items-center gap-6">
          <Link
            href="/"
            className="text-lg font-medium text-zinc-400 transition-colors hover:text-black dark:hover:text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-lg font-medium text-zinc-400 transition-colors hover:text-black dark:hover:text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-lg font-medium text-zinc-400 transition-colors hover:text-black dark:hover:text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            href="/cart"
            className="text-lg font-medium text-zinc-400 transition-colors hover:text-black dark:hover:text-white"
            onClick={() => setIsMenuOpen(false)}
          >
            Cart
          </Link>
          {user ? (
            <Link
              href="/dashboard"
              className="rounded-full bg-amber-500 px-8 py-3 text-lg font-medium text-black transition-colors hover:bg-amber-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/auth"
              className="rounded-full bg-black px-8 py-3 text-lg font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign In
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
