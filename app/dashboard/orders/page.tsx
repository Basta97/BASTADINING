"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/database.types";
import {
  Search,
  Filter,
  Download,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

type OrderRow = Database["public"]["Tables"]["orders"]["Row"] & {
  order_items: { count: number }[];
};

interface Order {
  id: number;
  customer: string;
  email: string;
  items: number;
  total: string;
  status: "pending" | "preparing" | "completed" | "cancelled" | "ready";
  date: string;
  time: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data, error } = await supabase
          .from("orders")
          .select("*, order_items(count)")
          .order("created_at", { ascending: false });

        if (error) throw error;

        if (data) {
          const formattedOrders: Order[] = data.map((item: OrderRow) => {
            const date = new Date(item.created_at);
            const now = new Date();
            const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);

            const timeString = diffInMinutes < 60
              ? `${diffInMinutes} mins ago`
              : diffInMinutes < 1440
                ? `${Math.floor(diffInMinutes / 60)} hours ago`
                : date.toLocaleDateString();

            return {
              id: item.id,
              customer: "Guest User", // Schema doesn't have name linked yet if null user
              email: "N/A", // Schema doesn't joined user email yet
              items: item.order_items[0]?.count || 0,
              total: `$${Number(item.total_amount).toFixed(2)}`,
              status: item.status ?? "pending",
              date: date.toISOString().split('T')[0],
              time: timeString
            };
          });
          setOrders(formattedOrders);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadge = (status: Order["status"]) => {
    const statusConfig = {
      pending: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-600 dark:text-yellow-400",
        icon: <Clock size={14} />,
      },
      preparing: {
        bg: "bg-blue-500/10",
        text: "text-blue-600 dark:text-blue-400",
        icon: <Clock size={14} />,
      },
      ready: {
        bg: "bg-purple-500/10",
        text: "text-purple-600 dark:text-purple-400",
        icon: <CheckCircle size={14} />,
      },
      completed: {
        bg: "bg-green-500/10",
        text: "text-green-600 dark:text-green-400",
        icon: <CheckCircle size={14} />,
      },
      cancelled: {
        bg: "bg-red-500/10",
        text: "text-red-600 dark:text-red-400",
        icon: <XCircle size={14} />,
      },
    };

    const config = statusConfig[status];

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${config?.bg || "bg-gray-100"} ${config?.text || "text-gray-600"}`}
      >
        {config?.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
          Orders
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Manage and track all restaurant orders
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm text-black placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
            />
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
            <Filter size={16} />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-white/10">
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Time
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-zinc-200 transition-colors hover:bg-zinc-50 dark:border-white/5 dark:hover:bg-zinc-900"
                >
                  <td className="px-6 py-4 text-sm font-medium text-black dark:text-white">
                    #{order.id}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-black dark:text-white">
                        {order.customer}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        {order.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {order.items} items
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-amber-500">
                    {order.total}
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                  <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {order.time}
                  </td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-2 text-sm font-medium text-amber-500 transition-colors hover:text-amber-600">
                      <Eye size={16} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-zinc-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (Simplified for now) */}
        {orders.length > 0 && (
          <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-4 dark:border-white/10">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Showing {orders.length} orders
            </p>
            <div className="flex gap-2">
              <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:hover:bg-zinc-800" disabled>
                Previous
              </button>
              <button className="rounded-lg border border-zinc-200 bg-amber-500 px-3 py-1.5 text-sm font-medium text-black transition-colors hover:bg-amber-400">
                1
              </button>
              <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
