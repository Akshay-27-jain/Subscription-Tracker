'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSubTrackStore } from '@/lib/store';
import { runBackgroundRenewalCheck } from '@/lib/cron-runner';
import { requestNotificationPermission } from '@/lib/browser-notifications';
import { SpatialNavDock } from '@/components/navigation/spatial-nav-dock';
import { CommandPalette } from '@/components/ui/command-palette';
import { ModalAddSubscription } from '@/components/ui/modal-add-subscription';
import { SubSphereWordmark } from '@/components/ui/logo';
import Link from 'next/link';
import { Search, Plus, Bell, Command, Globe, Sun, Moon, Laptop } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { subscriptions, recommendations, currency, setCurrency, themeMode, setThemeMode } = useSubTrackStore();

  const pendingCount = recommendations.filter(r => r.status === 'PENDING').length;

  // Automated Zero-Cost Renewal Check & Desktop Notification Permission Request
  useEffect(() => {
    requestNotificationPermission();
    if (subscriptions && subscriptions.length > 0) {
      runBackgroundRenewalCheck(subscriptions);
    }
  }, [subscriptions]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white overflow-x-hidden max-w-full relative pb-24">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Top Navbar Header */}
        <header className="h-16 px-4 sm:px-8 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-xl flex items-center justify-between z-20 shrink-0">
          
          {/* Left: Brand Logo & Wordmark */}
          <Link href="/dashboard" className="flex items-center space-x-3 group">
            <SubSphereWordmark size="md" showTagline />
          </Link>

          {/* Middle: Quick Search Trigger */}
          <button
            onClick={() => setCmdOpen(true)}
            className="hidden md:flex items-center space-x-3 px-4 py-2 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-700 transition-all text-xs font-medium w-64 lg:w-96"
          >
            <Search className="w-4 h-4 text-sky-400" />
            <span className="truncate">Search subscriptions, AI actions...</span>
            <kbd className="ml-auto flex items-center space-x-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-slate-200 dark:bg-zinc-800 rounded text-slate-600 dark:text-zinc-300">
              <Command className="w-3 h-3 inline" /> K
            </kbd>
          </button>

          {/* Right Header Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Quick Currency Dropdown */}
            <div className="relative flex items-center">
              <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-bold text-sky-500">
                <Globe className="w-3.5 h-3.5" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-transparent text-slate-900 dark:text-white focus:outline-none cursor-pointer font-mono font-bold"
                >
                  <option value="INR" className="bg-white dark:bg-black text-slate-900 dark:text-white">₹ INR</option>
                  <option value="USD" className="bg-white dark:bg-black text-slate-900 dark:text-white">$ USD</option>
                  <option value="EUR" className="bg-white dark:bg-black text-slate-900 dark:text-white">€ EUR</option>
                  <option value="GBP" className="bg-white dark:bg-black text-slate-900 dark:text-white">£ GBP</option>
                  <option value="JPY" className="bg-white dark:bg-black text-slate-900 dark:text-white">¥ JPY</option>
                </select>
              </div>
            </div>

            {/* Quick Theme Toggle Button */}
            <button
              onClick={() => {
                const nextMode = themeMode === 'dark' ? 'light' : themeMode === 'light' ? 'system' : 'dark';
                setThemeMode(nextMode);
              }}
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors"
              title={`Theme: ${themeMode.toUpperCase()} (Click to toggle)`}
            >
              {themeMode === 'dark' ? <Moon className="w-4 h-4 text-sky-400" /> : themeMode === 'light' ? <Sun className="w-4 h-4 text-amber-500" /> : <Laptop className="w-4 h-4 text-emerald-500" />}
            </button>

            {/* Add Subscription Button */}
            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-md hover:bg-sky-400 transition-all hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Subscription</span>
            </button>

            {/* Notifications Trigger */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {pendingCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                )}
              </button>

              {/* Notifications Popover */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-950 rounded-2xl shadow-2xl border border-slate-200 dark:border-zinc-800 p-4 z-50 text-xs space-y-3">
                  <div className="flex items-center justify-between font-bold border-b border-slate-200 dark:border-zinc-800 pb-2">
                    <span className="text-slate-900 dark:text-white">AI Alerts ({pendingCount})</span>
                    <button onClick={() => setNotificationsOpen(false)} className="text-slate-400 dark:text-zinc-500 hover:text-black dark:hover:text-white">Close</button>
                  </div>
                  {recommendations.slice(0, 3).map((rec) => (
                    <div key={rec.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-900 space-y-1">
                      <div className="font-semibold text-slate-800 dark:text-zinc-200">{rec.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-zinc-400">{rec.description}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </header>

        {/* Page View Body with Animated Route Transition */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 pb-24">
          <div key={pathname} className="animate-fade-in transition-all duration-300">
            {children}
          </div>
        </main>
      </div>

      {/* Floating Vision Pro Style Spatial Navigation Dock */}
      <SpatialNavDock onOpenAddModal={() => setAddModalOpen(true)} />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenAddModal={() => setAddModalOpen(true)}
      />

      {/* Modal Add / Edit Subscription */}
      <ModalAddSubscription
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

    </div>
  );
}
