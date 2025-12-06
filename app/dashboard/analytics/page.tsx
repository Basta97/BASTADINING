"use client";

import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ReactNode;
}

function StatCard({ title, value, change, trend, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
      <div className="flex items-center justify-between mb-4">
        <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
          {icon}
        </div>
        <span
          className={`flex items-center gap-1 text-sm font-semibold ${
            trend === "up" ? "text-green-500" : "text-red-500"
          }`}
        >
          {trend === "up" ? (
            <ArrowUpRight size={16} />
          ) : (
            <ArrowDownRight size={16} />
          )}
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

interface RevenueBarProps {
  label: string;
  value: number;
  maxValue: number;
}

function RevenueBar({ label, value, maxValue }: RevenueBarProps) {
  const percentage = (value / maxValue) * 100;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-black dark:text-white">
          {label}
        </span>
        <span className="text-sm font-semibold text-amber-500">
          ${value.toLocaleString()}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$156,842",
      change: "+22.5%",
      trend: "up" as const,
      icon: <DollarSign size={24} />,
    },
    {
      title: "Total Orders",
      value: "3,456",
      change: "+18.2%",
      trend: "up" as const,
      icon: <ShoppingBag size={24} />,
    },
    {
      title: "Total Customers",
      value: "2,847",
      change: "+12.8%",
      trend: "up" as const,
      icon: <Users size={24} />,
    },
    {
      title: "Menu Items Sold",
      value: "8,234",
      change: "-3.2%",
      trend: "down" as const,
      icon: <Package size={24} />,
    },
  ];

  const revenueData = [
    { label: "Monday", value: 18500 },
    { label: "Tuesday", value: 22300 },
    { label: "Wednesday", value: 25800 },
    { label: "Thursday", value: 21200 },
    { label: "Friday", value: 32400 },
    { label: "Saturday", value: 38900 },
    { label: "Sunday", value: 28600 },
  ];

  const topProducts = [
    {
      name: "Wagyu Beef Burger",
      orders: 342,
      revenue: "$9,576",
      trend: "up",
    },
    { name: "Lobster Linguine", orders: 289, revenue: "$9,826", trend: "up" },
    {
      name: "Truffle Arancini",
      orders: 456,
      revenue: "$6,384",
      trend: "down",
    },
    {
      name: "Pan-Seared Scallops",
      orders: 198,
      revenue: "$4,356",
      trend: "up",
    },
    { name: "Chocolate Fondant", orders: 267, revenue: "$3,204", trend: "up" },
  ];

  const maxRevenue = Math.max(...revenueData.map((d) => d.value));

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
            Analytics
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Track your restaurant&apos;s performance and insights
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
          <Calendar size={16} />
          Last 30 days
        </button>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white">
                  Weekly Revenue
                </h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Revenue breakdown for the past week
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-sm font-semibold text-green-500">
                  +15.3%
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {revenueData.map((data, index) => (
                <RevenueBar
                  key={index}
                  label={data.label}
                  value={data.value}
                  maxValue={maxRevenue}
                />
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-lg bg-amber-500/10 p-4">
              <div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Total Weekly Revenue
                </p>
                <p className="mt-1 text-2xl font-bold text-black dark:text-white">
                  $187,700
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  Average per Day
                </p>
                <p className="mt-1 text-2xl font-bold text-amber-500">
                  $26,814
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Top Products
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Best sellers this month
              </p>
            </div>

            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-black">
                        {index + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-black dark:text-white">
                        {product.name}
                      </h3>
                    </div>
                    <div className="ml-8 mt-1 flex items-center gap-3">
                      <span className="text-xs text-zinc-600 dark:text-zinc-400">
                        {product.orders} orders
                      </span>
                      <span
                        className={`flex items-center gap-0.5 text-xs font-medium ${
                          product.trend === "up"
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {product.trend === "up" ? (
                          <TrendingUp size={12} />
                        ) : (
                          <TrendingDown size={12} />
                        )}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-amber-500">
                    {product.revenue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-black dark:text-white">
              Customer Satisfaction
            </h3>
            <div className="rounded-full bg-green-500/10 p-2 text-green-500">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-black dark:text-white">4.8</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Average rating from 1,234 reviews
          </p>
          <div className="mt-4 flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div
                key={star}
                className={`h-2 flex-1 rounded-full ${
                  star <= 4 ? "bg-amber-500" : "bg-zinc-200 dark:bg-zinc-800"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-black dark:text-white">
              Repeat Customers
            </h3>
            <div className="rounded-full bg-amber-500/10 p-2 text-amber-500">
              <Users size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-black dark:text-white">68%</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            1,935 returning customers this month
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-amber-500 to-amber-400" />
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-black dark:text-white">
              Avg Order Value
            </h3>
            <div className="rounded-full bg-blue-500/10 p-2 text-blue-500">
              <DollarSign size={20} />
            </div>
          </div>
          <p className="text-4xl font-bold text-black dark:text-white">$45</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-green-500">+8.2%</span> from
            last month
          </p>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 text-center">
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Min</p>
              <p className="mt-1 text-sm font-semibold text-black dark:text-white">
                $12
              </p>
            </div>
            <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex-1 text-center">
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Max</p>
              <p className="mt-1 text-sm font-semibold text-black dark:text-white">
                $234
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
