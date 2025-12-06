"use client";

import {
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  Star,
  ShoppingBag,
  MoreVertical,
} from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  orders: number;
  totalSpent: string;
  rating: number;
  lastOrder: string;
  status: "active" | "inactive";
}

export default function CustomersPage() {
  const customers: Customer[] = [
    {
      id: "CUST-001",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      orders: 24,
      totalSpent: "$2,145",
      rating: 4.8,
      lastOrder: "2 days ago",
      status: "active",
    },
    {
      id: "CUST-002",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 234-5678",
      location: "Los Angeles, CA",
      orders: 18,
      totalSpent: "$1,842",
      rating: 4.9,
      lastOrder: "1 day ago",
      status: "active",
    },
    {
      id: "CUST-003",
      name: "Michael Brown",
      email: "m.brown@email.com",
      phone: "+1 (555) 345-6789",
      location: "Chicago, IL",
      orders: 32,
      totalSpent: "$3,456",
      rating: 4.7,
      lastOrder: "5 days ago",
      status: "active",
    },
    {
      id: "CUST-004",
      name: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 456-7890",
      location: "Houston, TX",
      orders: 12,
      totalSpent: "$987",
      rating: 4.6,
      lastOrder: "3 days ago",
      status: "active",
    },
    {
      id: "CUST-005",
      name: "David Wilson",
      email: "d.wilson@email.com",
      phone: "+1 (555) 567-8901",
      location: "Miami, FL",
      orders: 8,
      totalSpent: "$564",
      rating: 4.5,
      lastOrder: "15 days ago",
      status: "inactive",
    },
    {
      id: "CUST-006",
      name: "Lisa Anderson",
      email: "l.anderson@email.com",
      phone: "+1 (555) 678-9012",
      location: "Seattle, WA",
      orders: 27,
      totalSpent: "$2,834",
      rating: 5.0,
      lastOrder: "1 day ago",
      status: "active",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
          Customers
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Manage your customer base and track their activity
        </p>
      </div>

      {/* Stats Overview */}
      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Total Customers
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                2,847
              </p>
            </div>
            <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
              <ShoppingBag size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm text-green-500 font-medium">
            +12.5% from last month
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Active Customers
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                2,456
              </p>
            </div>
            <div className="rounded-full bg-green-500/10 p-3 text-green-500">
              <Star size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm text-green-500 font-medium">
            86% of total
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Avg Orders
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                18.2
              </p>
            </div>
            <div className="rounded-full bg-blue-500/10 p-3 text-blue-500">
              <ShoppingBag size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm text-green-500 font-medium">
            +8.3% from last month
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Avg Rating
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                4.8
              </p>
            </div>
            <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
              <Star size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm text-green-500 font-medium">
            Excellent feedback
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search customers..."
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm text-black placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
            <Filter size={16} />
            Filter
          </button>
          <button className="rounded-lg bg-amber-500 px-6 py-2 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
            Export List
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-white/10">
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Orders
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Total Spent
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-black dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-zinc-200 transition-colors hover:bg-zinc-50 dark:border-white/5 dark:hover:bg-zinc-900"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-black">
                        {customer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black dark:text-white">
                          {customer.name}
                        </p>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">
                          {customer.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <Mail size={14} />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <Phone size={14} />
                        {customer.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <MapPin size={14} />
                        {customer.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-black dark:text-white">
                        {customer.orders}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        Last: {customer.lastOrder}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-amber-500">
                      {customer.totalSpent}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star
                        size={14}
                        className="fill-amber-500 text-amber-500"
                      />
                      <span className="text-sm font-medium text-black dark:text-white">
                        {customer.rating}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        customer.status === "active"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400"
                          : "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {customer.status.charAt(0).toUpperCase() +
                        customer.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-zinc-600 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-4 dark:border-white/10">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Showing 1 to 6 of 2,847 customers
          </p>
          <div className="flex gap-2">
            <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:hover:bg-zinc-800">
              Previous
            </button>
            <button className="rounded-lg border border-zinc-200 bg-amber-500 px-3 py-1.5 text-sm font-medium text-black transition-colors hover:bg-amber-400">
              1
            </button>
            <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800">
              2
            </button>
            <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800">
              3
            </button>
            <button className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
