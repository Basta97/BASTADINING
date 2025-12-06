"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Bell,
  CreditCard,
  Globe,
  Shield,
  Palette,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: <User size={20} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={20} /> },
    { id: "security", label: "Security", icon: <Shield size={20} /> },
    { id: "billing", label: "Billing", icon: <CreditCard size={20} /> },
    { id: "appearance", label: "Appearance", icon: <Palette size={20} /> },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter text-black dark:text-white sm:text-5xl">
          Settings
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-white/10 dark:bg-zinc-950">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-amber-500 text-black"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {activeTab === "general" && (
            <div className="space-y-6">
              {/* Profile Information */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Profile Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-2xl font-bold text-black">
                      AD
                    </div>
                    <button className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                      Change Photo
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                        Restaurant Name
                      </label>
                      <input
                        type="text"
                        defaultValue="BastaDining"
                        className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        defaultValue="Admin User"
                        className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      <Mail className="mb-1 inline" size={16} /> Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue="admin@bastadining.com"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      <Phone className="mb-1 inline" size={16} /> Phone Number
                    </label>
                    <input
                      type="tel"
                      defaultValue="+1 (555) 123-4567"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      <MapPin className="mb-1 inline" size={16} /> Address
                    </label>
                    <textarea
                      rows={3}
                      defaultValue="123 Main Street, New York, NY 10001"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Business Hours
                </h2>
                <div className="space-y-3">
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ].map((day) => (
                    <div
                      key={day}
                      className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900"
                    >
                      <span className="font-medium text-black dark:text-white">
                        {day}
                      </span>
                      <div className="flex items-center gap-4">
                        <input
                          type="time"
                          defaultValue="09:00"
                          className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-sm text-black dark:border-white/10 dark:bg-zinc-800 dark:text-white"
                        />
                        <span className="text-zinc-600 dark:text-zinc-400">
                          to
                        </span>
                        <input
                          type="time"
                          defaultValue="22:00"
                          className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-sm text-black dark:border-white/10 dark:bg-zinc-800 dark:text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
                  <Save size={20} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
              <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                Notification Preferences
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-black dark:text-white">
                    Order Notifications
                  </h3>
                  <div className="space-y-3">
                    {[
                      "New order received",
                      "Order status updates",
                      "Order cancellations",
                      "Payment confirmations",
                    ].map((notification) => (
                      <label
                        key={notification}
                        className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900"
                      >
                        <span className="text-sm font-medium text-black dark:text-white">
                          {notification}
                        </span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="h-5 w-5 rounded border-zinc-300 text-amber-500 focus:ring-2 focus:ring-amber-500/20"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-lg font-semibold text-black dark:text-white">
                    Marketing
                  </h3>
                  <div className="space-y-3">
                    {[
                      "Promotional emails",
                      "Newsletter updates",
                      "Product announcements",
                    ].map((notification) => (
                      <label
                        key={notification}
                        className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900"
                      >
                        <span className="text-sm font-medium text-black dark:text-white">
                          {notification}
                        </span>
                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded border-zinc-300 text-amber-500 focus:ring-2 focus:ring-amber-500/20"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
                    <Save size={20} />
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Change Password
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
                    />
                  </div>
                  <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
                    <Lock size={16} />
                    Update Password
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Two-Factor Authentication
                </h2>
                <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900">
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">
                      Enable 2FA
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <button className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Current Plan
                </h2>
                <div className="rounded-lg border-2 border-amber-500 bg-amber-500/5 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-black dark:text-white">
                        Professional Plan
                      </h3>
                      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                        Unlimited orders and advanced features
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-amber-500">
                        $99
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        per month
                      </p>
                    </div>
                  </div>
                  <button className="mt-4 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                    Change Plan
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500">
                        <CreditCard size={24} className="text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-black dark:text-white">
                          •••• •••• •••• 4242
                        </p>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          Expires 12/25
                        </p>
                      </div>
                    </div>
                    <button className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                      Update
                    </button>
                  </div>
                  <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
                    Add Payment Method
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
              <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
                Appearance Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-black dark:text-white">
                    Theme
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <button className="rounded-lg border-2 border-amber-500 bg-white p-4 text-left transition-colors dark:bg-zinc-900">
                      <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-zinc-100 to-zinc-200">
                        <span className="text-2xl">☀️</span>
                      </div>
                      <p className="font-semibold text-black dark:text-white">
                        Light
                      </p>
                    </button>
                    <button className="rounded-lg border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-amber-500 dark:border-white/10 dark:bg-zinc-900">
                      <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900">
                        <span className="text-2xl">🌙</span>
                      </div>
                      <p className="font-semibold text-black dark:text-white">
                        Dark
                      </p>
                    </button>
                    <button className="rounded-lg border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-amber-500 dark:border-white/10 dark:bg-zinc-900">
                      <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-zinc-300 via-zinc-100 to-zinc-800">
                        <span className="text-2xl">🔄</span>
                      </div>
                      <p className="font-semibold text-black dark:text-white">
                        System
                      </p>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-lg font-semibold text-black dark:text-white">
                    Language
                  </h3>
                  <select className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-black focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-white/10 dark:bg-zinc-900 dark:text-white">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>

                <div className="flex justify-end">
                  <button className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-400">
                    <Save size={20} />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
