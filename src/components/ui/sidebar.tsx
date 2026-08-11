'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSubTrackStore } from '@/lib/store';
import { playUiClick } from '@/lib/audio-effects';
import { LogoMark } from '@/components/ui/logo';
import { AnimeAvatarSvg } from '@/components/ui/anime-avatars';
import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Calendar as CalendarIcon,
  BellRing,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ShieldCheck,
  User,
  Crown,
  Zap
} from 'lucide-react';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { subscriptions, recommendations, stats, userProfile } = useSubTrackStore();

  const initials = userProfile.displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const pendingAiCount = recommendations.filter(r => r.status === 'PENDING').length;
  const activeSubsCount = subscriptions.filter(s => s.status === 'ACTIVE').length;

  const getRank = (score: number) => {
    if (score >= 90) return { emoji: '👑', title: 'Enterprise Auditor', color: 'text-amber-400' };
    if (score >= 75) return { emoji: '⚡', title: 'Cost Slayer', color: 'text-sky-400' };
    if (score >= 55) return { emoji: '🚀', title: 'Optimizer', color: 'text-emerald-400' };
    return { emoji: '🛡️', title: 'Guardian', color: 'text-purple-400' };
  };

  const rank = getRank(stats.healthScore);

  const navItems = [
    { name: 'Overview & 3D Flow', href: '/dashboard', icon: LayoutDashboard, section: '3D MONEY FLOW' },
    { name: 'Subscriptions', href: '/dashboard/subscriptions', icon: CreditCard, badge: activeSubsCount, section: 'SUBSCRIPTIONS' },
    { name: 'Calendar & Renewals', href: '/dashboard/calendar', icon: CalendarIcon, section: 'SUBSCRIPTIONS' },
    { name: 'Reminders', href: '/dashboard/reminders', icon: BellRing, section: 'SUBSCRIPTIONS' },
    { name: 'AI Analytics', href: '/dashboard/analytics', icon: BarChart3, badge: pendingAiCount > 0 ? `${pendingAiCount} Alert` : undefined, section: 'INTELLIGENCE' },
    { name: 'Profile & OS', href: '/dashboard/profile', icon: User, section: 'SYSTEM' },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings, section: 'SYSTEM' },
  ];

  return (
    <aside
      className={`relative flex flex-col h-screen bg-white dark:bg-[#030712] border-r border-slate-200 dark:border-zinc-900 transition-all duration-300 ease-in-out z-30 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Branding Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-zinc-900 shrink-0">
        <Link href="/dashboard" className="flex items-center space-x-3 overflow-hidden group">
          <div className="group-hover:scale-105 transition-transform shrink-0">
            <LogoMark size={collapsed ? 32 : 36} />
          </div>
          {!collapsed && (
            <div className="truncate animate-fade-in">
              <span className="heading-font text-lg font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-1">
                Sub<span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Sphere</span>
                <span className="text-[9px] uppercase font-bold px-1 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">OS</span>
              </span>
            </div>
          )}
        </Link>

        <button
          onClick={() => { setCollapsed(!collapsed); playUiClick(); }}
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-200 dark:hover:bg-zinc-800 transition-all hover:scale-110"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Rank Badge (when expanded) */}
      {!collapsed && (
        <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-transparent border border-sky-500/20 flex items-center space-x-2 animate-fade-in">
          <span className="text-base">{rank.emoji}</span>
          <div>
            <div className={`text-xs font-bold ${rank.color}`}>{rank.title}</div>
            <div className="text-[10px] text-zinc-500">SubSphere Score: {stats.healthScore}/100</div>
          </div>
          <div className="ml-auto">
            <Zap className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          </div>
        </div>
      )}

      {/* Main Navigation Links */}
      <nav className="flex-1 py-3 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => playUiClick()}
              className={`relative flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ease-in-out group ${
                isActive
                  ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400 font-bold border border-sky-500/30 shadow-md shadow-sky-500/5 translate-x-1'
                  : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-white hover:translate-x-1'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-sky-500 shadow-glow animate-pulse" />
              )}

              <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                isActive ? 'text-sky-500' : 'text-slate-500 dark:text-zinc-400 group-hover:text-slate-900 dark:group-hover:text-white'
              }`} />

              {!collapsed && (
                <span className="truncate transition-opacity duration-200">{item.name}</span>
              )}

              {!collapsed && item.badge && (
                <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30 shrink-0 animate-fade-in">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Health Score Mini Widget */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-2xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-zinc-900 shrink-0 animate-fade-in">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-slate-700 dark:text-zinc-300 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Health Score</span>
            </span>
            <span className="text-emerald-500 font-bold">{stats.healthScore}/100</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-zinc-900 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700"
              style={{ width: `${stats.healthScore}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400">
            <span>Potential Savings</span>
            <span className="font-bold text-emerald-500">+₹{stats.monthlySavingsPotential}/mo</span>
          </div>
        </div>
      )}

      {/* Footer Profile */}
      <div className="p-3 border-t border-slate-200 dark:border-zinc-900 flex items-center justify-between shrink-0">
        <Link href="/dashboard/profile" className="flex items-center space-x-3 overflow-hidden group flex-1 min-w-0">
          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 shadow-md group-hover:scale-110 transition-transform flex items-center justify-center bg-zinc-900 border border-zinc-800" style={{ boxShadow: `0 0 12px ${userProfile.selectedAccent}40` }}>
            {userProfile.avatarType === 'anime' ? (
              <AnimeAvatarSvg characterId={userProfile.selectedAnimeId} size={36} />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center font-bold text-xs">
                {initials}
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="truncate animate-fade-in min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">{userProfile.displayName}</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 truncate">{userProfile.email}</div>
            </div>
          )}
        </Link>

        {!collapsed && (
          <Link
            href="/"
            className="p-1.5 rounded-lg text-slate-400 dark:text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-colors ml-2 shrink-0"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </Link>
        )}
      </div>
    </aside>
  );
}
