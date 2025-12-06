"use client";

import {
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  Package,
  Clock,
  Star,
  ChefHat,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  trend: "up" | "down";
}

function StatCard({ title, value, change, icon, trend }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 backdrop-blur-sm transition-all hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center justify-between mb-4">
        <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
          {icon}
        </div>
        <span
          className={`text-sm font-medium ${trend === "up" ? "text-green-500" : "text-red-500"}`}
        >
          {change}
        </span>
      </div>
      <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        {title}
      </h3>
      <p className="mt-2 text-3xl font-bold text-black dark:text-white">
        {value}
      </p>
    </div>
  );
}

interface RecentOrderProps {
  id: string;
  customer: string;
  items: number;
  total: string;
  status: "pending" | "completed" | "preparing";
  time: string;
}

function RecentOrder({
  id,
  customer,
  items,
  total,
  status,
  time,
}: RecentOrderProps) {
  const statusColors = {
    pending: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
    preparing: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    completed: "bg-green-500/10 text-green-600 dark:text-green-400",
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h4 className="font-semibold text-black dark:text-white">
            {customer}
          </h4>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[status]}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Order #{id} • {items} items • {time}
        </p>
      </div>
      <div className="text-right">
        <p className="text-lg font-bold text-amber-500">{total}</p>
      </div>
    </div>
  );
}

interface TopDishProps {
  name: string;
  orders: number;
  revenue: string;
  rating: number;
}

function TopDish({ name, orders, revenue, rating }: TopDishProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-amber-500/10 p-2 text-amber-500">
          <ChefHat size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-black dark:text-white">{name}</h4>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              {orders} orders
            </span>
            <span className="text-zinc-400">•</span>
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-amber-500 text-amber-500" />
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                {rating}
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-lg font-bold text-amber-500">{revenue}</p>
    </div>
  );
}

export default function Dashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20.1%",
      icon: <DollarSign size={24} />,
      trend: "up" as const,
    },
    {
      title: "Orders Today",
      value: "127",
      change: "+12.5%",
      icon: <ShoppingBag size={24} />,
      trend: "up" as const,
    },
    {
      title: "Active Customers",
      value: "2,453",
      change: "+8.2%",
      icon: <Users size={24} />,
      trend: "up" as const,
    },
    {
      title: "Avg Order Value",
      value: "$356",
      change: "+3.1%",
      icon: <TrendingUp size={24} />,
      trend: "up" as const,
    },
  ];

  const recentOrders: RecentOrderProps[] = [
    {
      id: "ORD-2453",
      customer: "John Smith",
      items: 3,
      total: "$87",
      status: "completed",
      time: "5 mins ago",
    },
    {
      id: "ORD-2452",
      customer: "Sarah Johnson",
      items: 2,
      total: "$64",
      status: "preparing",
      time: "12 mins ago",
    },
    {
      id: "ORD-2451",
      customer: "Michael Brown",
      items: 5,
      total: "$142",
      status: "pending",
      time: "18 mins ago",
    },
    {
      id: "ORD-2450",
      customer: "Emily Davis",
      items: 1,
      total: "$28",
      status: "completed",
      time: "25 mins ago",
    },
  ];

  const topDishes: TopDishProps[] = [
    {
      name: "Wagyu Beef Burger",
      orders: 89,
      revenue: "$2,492",
      rating: 4.9,
    },
    {
      name: "Lobster Linguine",
      orders: 67,
      revenue: "$2,278",
      rating: 4.8,
    },
    {
      name: "Truffle Arancini",
      orders: 124,
      revenue: "$1,736",
      rating: 4.7,
    },
    {
      name: "Pan-Seared Scallops",
      orders: 53,
      revenue: "$1,166",
      rating: 4.9,
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
          Dashboard
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white">
                  Recent Orders
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Latest orders from your restaurant
                </p>
              </div>
              <button className="rounded-full border border-zinc-200 bg-transparent px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <RecentOrder key={order.id} {...order} />
              ))}
            </div>
          </div>
        </div>

        {/* Top Dishes */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-zinc-200 bg-white/50 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Top Dishes
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Best performing menu items
              </p>
            </div>
            <div className="space-y-4">
              {topDishes.map((dish, index) => (
                <TopDish key={index} {...dish} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-2xl border border-zinc-200 bg-white/50 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
        <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-all hover:border-amber-500 hover:bg-amber-500/5 dark:border-white/5 dark:bg-zinc-900 dark:hover:border-amber-500">
            <Package className="text-amber-500" size={24} />
            <div className="text-left">
              <h3 className="font-semibold text-black dark:text-white">
                Add Menu Item
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Create new dish
              </p>
            </div>
          </button>
          <button className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-all hover:border-amber-500 hover:bg-amber-500/5 dark:border-white/5 dark:bg-zinc-900 dark:hover:border-amber-500">
            <Clock className="text-amber-500" size={24} />
            <div className="text-left">
              <h3 className="font-semibold text-black dark:text-white">
                View Analytics
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Detailed reports
              </p>
            </div>
          </button>
          <button className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-all hover:border-amber-500 hover:bg-amber-500/5 dark:border-white/5 dark:bg-zinc-900 dark:hover:border-amber-500">
            <Users className="text-amber-500" size={24} />
            <div className="text-left">
              <h3 className="font-semibold text-black dark:text-white">
                Manage Staff
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Team settings
              </p>
            </div>
          </button>
          <button className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-all hover:border-amber-500 hover:bg-amber-500/5 dark:border-white/5 dark:bg-zinc-900 dark:hover:border-amber-500">
            <Star className="text-amber-500" size={24} />
            <div className="text-left">
              <h3 className="font-semibold text-black dark:text-white">
                Reviews
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Customer feedback
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
