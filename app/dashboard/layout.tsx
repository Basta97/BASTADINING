"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ChefHat,
  Settings,
  BarChart3,
  Menu,
  X,
  LogOut,
  Calendar,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

interface SidebarLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

function SidebarLink({ href, icon, label, isActive }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
        isActive
          ? "bg-amber-500 text-black"
          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800",
      )}
    >
      {icon}
      {label}
    </Link>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    {
      href: "/dashboard",
      icon: <LayoutDashboard size={20} />,
      label: "Overview",
    },
    {
      href: "/dashboard/reservations",
      icon: <Calendar size={20} />,
      label: "Reservations",
    },
    {
      href: "/dashboard/orders",
      icon: <ShoppingBag size={20} />,
      label: "Orders",
    },
    {
      href: "/dashboard/menu",
      icon: <ChefHat size={20} />,
      label: "Menu",
    },
    {
      href: "/dashboard/customers",
      icon: <Users size={20} />,
      label: "Customers",
    },
    {
      href: "/dashboard/analytics",
      icon: <BarChart3 size={20} />,
      label: "Analytics",
    },
    {
      href: "/dashboard/settings",
      icon: <Settings size={20} />,
      label: "Settings",
    },
  ];

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-black">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 flex-col border-r border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950 lg:flex">
        <div className="flex h-16 items-center border-b border-zinc-200 px-6 dark:border-white/10">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
              BASTA<span className="text-amber-500">DINING</span>
            </span>
          </Link>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => (
            <SidebarLink
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              isActive={pathname === item.href}
            />
          ))}
        </nav>
        <div className="border-t border-zinc-200 p-4 dark:border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            <LogOut size={20} />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden",
          isSidebarOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setIsSidebarOpen(false)}
      >
        <aside
          className={cn(
            "absolute left-0 top-0 h-full w-64 transform border-r border-zinc-200 bg-white transition-transform dark:border-white/10 dark:bg-zinc-950",
            isSidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-6 dark:border-white/10">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tighter text-black dark:text-white">
                BASTA<span className="text-amber-500">DINING</span>
              </span>
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-zinc-600 dark:text-zinc-400"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => (
              <div key={item.href} onClick={() => setIsSidebarOpen(false)}>
                <SidebarLink
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  isActive={pathname === item.href}
                />
              </div>
            ))}
          </nav>
          <div className="border-t border-zinc-200 p-4 dark:border-white/10">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              onClick={() => setIsSidebarOpen(false)}
            >
              <LogOut size={20} />
              Back to Website
            </Link>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-4 dark:border-white/10 dark:bg-zinc-950 sm:px-6 lg:px-8">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-zinc-600 dark:text-zinc-400 lg:hidden"
          >
            <Menu size={24} />
          </button>
          <div className="flex-1 lg:ml-0">
            <h1 className="text-lg font-semibold text-black dark:text-white lg:text-xl">
              Dashboard
            </h1>
          </div>
          <ThemeToggle />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
