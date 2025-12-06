"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  Plus,
  Eye,
} from "lucide-react";

interface Reservation {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  table: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  specialRequests?: string;
}

export default function ReservationsPage() {
  const [selectedStatus, setSelectedStatus] = useState("all");

  const reservations: Reservation[] = [
    {
      id: "RES-001",
      customerName: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      date: "2024-01-20",
      time: "19:00",
      guests: 4,
      table: "T-12",
      status: "confirmed",
      specialRequests: "Window seat preferred",
    },
    {
      id: "RES-002",
      customerName: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 234-5678",
      date: "2024-01-20",
      time: "20:00",
      guests: 2,
      table: "T-05",
      status: "confirmed",
    },
    {
      id: "RES-003",
      customerName: "Michael Brown",
      email: "m.brown@email.com",
      phone: "+1 (555) 345-6789",
      date: "2024-01-20",
      time: "18:30",
      guests: 6,
      table: "T-20",
      status: "pending",
      specialRequests: "Birthday celebration, need cake",
    },
    {
      id: "RES-004",
      customerName: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 456-7890",
      date: "2024-01-21",
      time: "19:30",
      guests: 3,
      table: "T-08",
      status: "confirmed",
    },
    {
      id: "RES-005",
      customerName: "David Wilson",
      email: "d.wilson@email.com",
      phone: "+1 (555) 567-8901",
      date: "2024-01-19",
      time: "20:00",
      guests: 2,
      table: "T-03",
      status: "completed",
    },
    {
      id: "RES-006",
      customerName: "Lisa Anderson",
      email: "l.anderson@email.com",
      phone: "+1 (555) 678-9012",
      date: "2024-01-20",
      time: "21:00",
      guests: 4,
      table: "T-15",
      status: "cancelled",
    },
  ];

  const statusFilters = [
    { id: "all", label: "All Reservations", count: reservations.length },
    {
      id: "confirmed",
      label: "Confirmed",
      count: reservations.filter((r) => r.status === "confirmed").length,
    },
    {
      id: "pending",
      label: "Pending",
      count: reservations.filter((r) => r.status === "pending").length,
    },
    {
      id: "completed",
      label: "Completed",
      count: reservations.filter((r) => r.status === "completed").length,
    },
  ];

  const filteredReservations =
    selectedStatus === "all"
      ? reservations
      : reservations.filter((r) => r.status === selectedStatus);

  const getStatusBadge = (status: Reservation["status"]) => {
    const statusConfig = {
      confirmed: {
        bg: "bg-green-500/10",
        text: "text-green-600 dark:text-green-400",
        icon: <CheckCircle size={14} />,
      },
      pending: {
        bg: "bg-yellow-500/10",
        text: "text-yellow-600 dark:text-yellow-400",
        icon: <AlertCircle size={14} />,
      },
      cancelled: {
        bg: "bg-red-500/10",
        text: "text-red-600 dark:text-red-400",
        icon: <XCircle size={14} />,
      },
      completed: {
        bg: "bg-blue-500/10",
        text: "text-blue-600 dark:text-blue-400",
        icon: <CheckCircle size={14} />,
      },
    };

    const config = statusConfig[status];

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${config.bg} ${config.text}`}
      >
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
            Reservations
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Manage table bookings and customer reservations
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
          <Plus size={20} />
          New Reservation
        </button>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Today&apos;s Reservations
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                24
              </p>
            </div>
            <div className="rounded-full bg-amber-500/10 p-3 text-amber-500">
              <Calendar size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-green-500">
            +8 from yesterday
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Total Guests
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                86
              </p>
            </div>
            <div className="rounded-full bg-blue-500/10 p-3 text-blue-500">
              <Users size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-green-500">
            Peak hours: 7-9 PM
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Pending Approval
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                3
              </p>
            </div>
            <div className="rounded-full bg-yellow-500/10 p-3 text-yellow-500">
              <AlertCircle size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-yellow-600 dark:text-yellow-400">
            Requires action
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Occupancy Rate
              </p>
              <p className="mt-2 text-3xl font-bold text-black dark:text-white">
                78%
              </p>
            </div>
            <div className="rounded-full bg-green-500/10 p-3 text-green-500">
              <CheckCircle size={24} />
            </div>
          </div>
          <p className="mt-4 text-sm font-medium text-green-500">
            Above target
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedStatus(filter.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selectedStatus === filter.id
                  ? "border-amber-500 bg-amber-500 text-black"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search reservations..."
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm text-black placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
            />
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Reservations List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredReservations.map((reservation) => (
          <div
            key={reservation.id}
            className="rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:border-amber-500/50 dark:border-white/10 dark:bg-zinc-950"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Left Section - Customer Info */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-black">
                  {reservation.customerName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-black dark:text-white">
                      {reservation.customerName}
                    </h3>
                    {getStatusBadge(reservation.status)}
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <Mail size={14} />
                      {reservation.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <Phone size={14} />
                      {reservation.phone}
                    </div>
                  </div>
                  {reservation.specialRequests && (
                    <div className="mt-2 rounded-lg bg-amber-500/10 px-3 py-2">
                      <p className="text-sm text-amber-600 dark:text-amber-400">
                        <strong>Special Request:</strong>{" "}
                        {reservation.specialRequests}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Section - Reservation Details */}
              <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-white/10 dark:bg-zinc-900">
                  <Calendar size={16} className="text-amber-500" />
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Date
                    </p>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {new Date(reservation.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-white/10 dark:bg-zinc-900">
                  <Clock size={16} className="text-amber-500" />
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Time
                    </p>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {reservation.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-white/10 dark:bg-zinc-900">
                  <Users size={16} className="text-amber-500" />
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Guests
                    </p>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {reservation.guests}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-amber-500/10 px-4 py-2">
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                      Table
                    </p>
                    <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                      {reservation.table}
                    </p>
                  </div>
                </div>

                {reservation.status === "pending" && (
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-600">
                      Confirm
                    </button>
                    <button className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400">
                      Cancel
                    </button>
                  </div>
                )}

                {reservation.status === "confirmed" && (
                  <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                    <Eye size={16} />
                    Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredReservations.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 bg-zinc-50 py-16 dark:border-white/10 dark:bg-zinc-900">
          <div className="rounded-full bg-amber-500/10 p-4 text-amber-500">
            <Calendar size={32} />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-black dark:text-white">
            No reservations found
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Try adjusting your filters or create a new reservation
          </p>
        </div>
      )}
    </div>
  );
}
