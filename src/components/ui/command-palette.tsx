'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSubTrackStore } from '@/lib/store';
import { playUiClick } from '@/lib/audio-effects';
import {
  Search, Command, CreditCard, LayoutDashboard, BarChart3,
  Calendar, BellRing, User, Settings, GitMerge, Plus,
  Sparkles, Moon, Sun, ArrowRight, ShieldCheck
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAddModal: () => void;
}

export function CommandPalette({ isOpen, onClose, onOpenAddModal }: CommandPaletteProps) {
  const router = useRouter();
  const { subscriptions, recommendations, mergeDuplicateSubscriptions, setThemeMode, themeMode } = useSubTrackStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          playUiClick();
          // Reset search query on open
          setQuery('');
          setSelectedIndex(0);
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Search items
  const filteredSubs = subscriptions.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.categoryName?.toLowerCase().includes(query.toLowerCase())
  );

  const actions = [
    {
      id: 'act-add',
      title: 'Add New Subscription',
      subtitle: 'Track cost, cycle & alerts',
      icon: Plus,
      action: () => { onClose(); onOpenAddModal(); }
    },
    {
      id: 'act-merge',
      title: 'Merge Duplicate Subscriptions',
      subtitle: 'Consolidate duplicate tiers into single entry',
      icon: GitMerge,
      action: () => { onClose(); mergeDuplicateSubscriptions(); }
    },
    {
      id: 'act-dash',
      title: 'Go to Dashboard Overview',
      subtitle: 'Health score & KPI metrics',
      icon: LayoutDashboard,
      action: () => { onClose(); router.push('/dashboard'); }
    },
    {
      id: 'act-subs',
      title: 'Go to Subscriptions Directory',
      subtitle: 'View, filter & manage all subscriptions',
      icon: CreditCard,
      action: () => { onClose(); router.push('/dashboard/subscriptions'); }
    },
    {
      id: 'act-analytics',
      title: 'Go to AI Telemetry & Analytics',
      subtitle: 'Savings simulator & cost breakdown',
      icon: BarChart3,
      action: () => { onClose(); router.push('/dashboard/analytics'); }
    },
    {
      id: 'act-cal',
      title: 'Go to Renewal Calendar',
      subtitle: 'Interactive payment timeline',
      icon: Calendar,
      action: () => { onClose(); router.push('/dashboard/calendar'); }
    },
    {
      id: 'act-profile',
      title: 'Go to Profile & Anime Customization',
      subtitle: 'Avatar characters & accent theme',
      icon: User,
      action: () => { onClose(); router.push('/dashboard/profile'); }
    },
    {
      id: 'act-theme',
      title: `Switch Theme Mode (${themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'})`,
      subtitle: 'Toggle light & dark themes',
      icon: themeMode === 'dark' ? Sun : Moon,
      action: () => { onClose(); setThemeMode(themeMode === 'dark' ? 'light' : 'dark'); }
    },
  ].filter(a => a.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-md animate-fade-in select-none">
      
      {/* Modal Box */}
      <div className="w-full max-w-xl rounded-3xl bg-[#09090B] border border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-zinc-800 flex items-center space-x-3 bg-black">
          <Search className="w-5 h-5 text-sky-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search subscription... (Press ESC to close)"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-zinc-500 font-medium"
          />
          <kbd className="hidden sm:inline-flex items-center space-x-1 px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400 shrink-0">
            <span>ESC</span>
          </kbd>
        </div>

        {/* Results Body */}
        <div className="p-3 space-y-4 overflow-y-auto flex-1">
          
          {/* Section 1: Subscriptions Match */}
          {filteredSubs.length > 0 && (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Subscriptions ({filteredSubs.length})
              </div>
              {filteredSubs.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => {
                    playUiClick();
                    onClose();
                    router.push('/dashboard/subscriptions');
                  }}
                  className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-sky-500/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <img src={sub.logoUrl} alt={sub.name} className="w-7 h-7 object-contain rounded-lg" />
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">{sub.name}</div>
                      <div className="text-[10px] text-zinc-400">{sub.categoryName}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-white">
                      ₹{sub.amount}
                    </div>
                    <div className="text-[9px] text-sky-400">Next: {sub.nextPaymentDate}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Section 2: Actions & Navigation */}
          {actions.length > 0 && (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Actions & Quick Navigation
              </div>
              {actions.map((act) => {
                const Icon = act.icon;
                return (
                  <div
                    key={act.id}
                    onClick={() => {
                      playUiClick();
                      act.action();
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 hover:border-sky-500/40 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-zinc-900 text-sky-400 flex items-center justify-center border border-zinc-800 shrink-0 group-hover:bg-sky-400 group-hover:text-black transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">{act.title}</div>
                        <div className="text-[10px] text-zinc-400">{act.subtitle}</div>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-sky-400 transition-colors" />
                  </div>
                );
              })}
            </div>
          )}

          {filteredSubs.length === 0 && actions.length === 0 && (
            <div className="text-center py-8 text-xs text-zinc-400">
              No matching commands or subscriptions found for "{query}".
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-3 border-t border-zinc-800 bg-black flex items-center justify-between text-[11px] text-zinc-500">
          <span>Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-300 font-mono">⌘K</kbd> anywhere to open</span>
          <span className="text-sky-400 font-bold">SubTrack AI Engine</span>
        </div>

      </div>
    </div>
  );
}
