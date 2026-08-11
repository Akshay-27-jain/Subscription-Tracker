'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useSubTrackStore } from '@/lib/store';
import { playUiClick } from '@/lib/audio-effects';
import {
  Home,
  CreditCard,
  Calendar,
  BarChart3,
  Sparkles,
  Settings,
  User,
  Plus
} from 'lucide-react';

export function SpatialNavDock({ onOpenAddModal }: { onOpenAddModal?: () => void }) {
  const pathname = usePathname();
  const { recommendations, subscriptions } = useSubTrackStore();
  const pendingAiCount = recommendations.filter(r => r.status === 'PENDING').length;

  const items = [
    { name: 'Home', href: '/dashboard', icon: Home },
    { name: 'Subscriptions', href: '/dashboard/subscriptions', icon: CreditCard, badge: subscriptions.length },
    { name: 'Renewals', href: '/dashboard/calendar', icon: Calendar },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'AI Insights', href: '/dashboard/analytics', icon: Sparkles, badge: pendingAiCount > 0 ? `${pendingAiCount}` : undefined },
    { name: 'Profile', href: '/dashboard/profile', icon: User },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center space-x-1.5 p-2 rounded-3xl bg-zinc-950/80 border border-zinc-800/80 shadow-2xl backdrop-blur-2xl"
        style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)' }}
      >
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => playUiClick()}
              className={`relative p-3 rounded-2xl flex items-center justify-center transition-all duration-200 group ${
                isActive
                  ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40 shadow-lg shadow-sky-500/10'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/80'
              }`}
              title={item.name}
            >
              <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
              
              {/* Tooltip on Hover */}
              <span className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-white whitespace-nowrap shadow-xl pointer-events-none">
                {item.name}
              </span>

              {/* Badge counter if present */}
              {item.badge && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sky-400 text-black font-extrabold text-[9px] flex items-center justify-center shadow-md">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        {/* Quick Add Button */}
        {onOpenAddModal && (
          <button
            onClick={() => { playUiClick(); onOpenAddModal(); }}
            className="ml-1 p-3 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-500 text-black font-bold hover:scale-105 transition-all shadow-lg shadow-sky-500/20"
            title="Add New Subscription"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </button>
        )}
      </motion.div>
    </div>
  );
}
