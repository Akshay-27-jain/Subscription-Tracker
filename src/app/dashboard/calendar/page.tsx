'use client';

import { useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Subscription } from '@/lib/types/subscription';
import { ThreeDCard } from '@/components/ui/three-d-card';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Bell,
  Clock,
  X,
  CreditCard
} from 'lucide-react';

export default function CalendarPage() {
  const { subscriptions, formatAmount, currency } = useSubTrackStore();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026
  const [selectedDaySubs, setSelectedDaySubs] = useState<{ day: number; subs: Subscription[] } | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // Map subscriptions to specific day of month
  const getSubsForDay = (day: number) => {
    return subscriptions.filter((sub) => {
      if (categoryFilter !== 'ALL' && sub.categoryId !== categoryFilter) return false;

      const paymentDate = new Date(sub.nextPaymentDate);
      return (
        paymentDate.getDate() === day &&
        paymentDate.getMonth() === month &&
        paymentDate.getFullYear() === year
      );
    });
  };

  // Monthly total in calendar
  const currentMonthSubs = subscriptions.filter((sub) => {
    const paymentDate = new Date(sub.nextPaymentDate);
    return paymentDate.getMonth() === month && paymentDate.getFullYear() === year;
  });

  const monthTotal = currentMonthSubs.reduce((acc, s) => acc + s.amount, 0);

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <CalendarIcon className="w-4 h-4" />
            <span>3D Interactive Renewal Schedule</span>
          </div>
          <h1 className="heading-font text-2xl sm:text-3xl font-extrabold text-white">
            Renewal Calendar
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Click on any date to inspect scheduled renewals, costs, and alert triggers.
          </p>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center space-x-3 bg-[#09090B] border border-zinc-800 p-1.5 rounded-2xl shrink-0">
          <button
            onClick={prevMonth}
            className="p-2 rounded-xl bg-black border border-zinc-800 text-zinc-300 hover:text-white hover:border-sky-400 transition-all"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="heading-font text-sm font-bold text-white px-3">
            {monthNames[month]} {year}
          </span>

          <button
            onClick={nextMonth}
            className="p-2 rounded-xl bg-black border border-zinc-800 text-zinc-300 hover:text-white hover:border-sky-400 transition-all"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Summary & Category Filters */}
      <div className="p-4 rounded-3xl bg-[#09090B] border border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-400 font-bold mr-1">Filter:</span>
          {['ALL', 'cat-1', 'cat-2', 'cat-3', 'cat-5'].map((catId) => (
            <button
              key={catId}
              onClick={() => setCategoryFilter(catId)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                categoryFilter === catId
                  ? 'bg-sky-400 text-black shadow-md'
                  : 'bg-black border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {catId === 'ALL' ? 'All Tiers' : catId === 'cat-1' ? 'Software' : catId === 'cat-2' ? 'Streaming' : catId === 'cat-3' ? 'Cloud' : 'AI'}
            </button>
          ))}
        </div>

        {/* Month Summary */}
        <div className="flex items-center space-x-3 text-xs">
          <span className="text-zinc-400 font-medium">Month Total:</span>
          <span className="font-mono font-extrabold text-sm text-sky-400">
            {formatAmount(monthTotal, currency)}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
            {currentMonthSubs.length} Renewals
          </span>
        </div>
      </div>

      {/* CALENDAR GRID STAGE */}
      <div className="p-6 rounded-3xl bg-[#09090B] border border-zinc-900 shadow-2xl space-y-4">
        
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold uppercase tracking-wider text-zinc-500 pb-2 border-b border-zinc-800">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>

        {/* Days Cells Grid */}
        <div className="grid grid-cols-7 gap-2 sm:gap-3">
          
          {/* Empty Padding Cells before 1st of month */}
          {Array.from({ length: firstDayOfWeek }).map((_, index) => (
            <div key={`empty-${index}`} className="h-28 rounded-2xl bg-black/40 border border-zinc-900/40 opacity-30" />
          ))}

          {/* Actual Day Cells */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const subsOnDay = getSubsForDay(day);
            const hasSubs = subsOnDay.length > 0;
            const isToday = day === 1 && month === 7 && year === 2026;

            return (
              <div
                key={`day-${day}`}
                onClick={() => {
                  if (hasSubs) {
                    setSelectedDaySubs({ day, subs: subsOnDay });
                  }
                }}
                className={`h-28 sm:h-32 rounded-2xl p-2 sm:p-3 border flex flex-col justify-between transition-all cursor-pointer group ${
                  hasSubs
                    ? 'bg-zinc-950 border-sky-500/40 hover:border-sky-400 shadow-glow'
                    : 'bg-black border-zinc-900 hover:border-zinc-800'
                } ${isToday ? 'ring-2 ring-sky-400/80' : ''}`}
              >
                {/* Cell Header */}
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-bold ${
                    isToday ? 'text-sky-400 underline' : 'text-zinc-300'
                  }`}>
                    {day}
                  </span>

                  {hasSubs && (
                    <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-sky-500/20 text-sky-400">
                      {subsOnDay.length}
                    </span>
                  )}
                </div>

                {/* Day Subscriptions Items (3D Mini Chips) */}
                <div className="space-y-1 overflow-y-auto max-h-20">
                  {subsOnDay.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-1 rounded-lg bg-black border border-zinc-800 flex items-center space-x-1.5 hover:border-sky-400 transition-colors"
                    >
                      <img src={sub.logoUrl} alt={sub.name} className="w-3.5 h-3.5 object-contain shrink-0" />
                      <span className="text-[10px] font-bold text-white truncate">{sub.name}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Cost Summary */}
                {hasSubs && (
                  <div className="text-[9px] font-mono font-bold text-emerald-400 truncate text-right">
                    {formatAmount(subsOnDay.reduce((acc, s) => acc + s.amount, 0), currency)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* DAY INSPECTOR MODAL */}
      {selectedDaySubs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md p-6 rounded-3xl bg-[#09090B] border border-zinc-800 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                <CalendarIcon className="w-4 h-4" />
                <span>Renewals for {monthNames[month]} {selectedDaySubs.day}, {year}</span>
              </div>

              <button
                onClick={() => setSelectedDaySubs(null)}
                className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {selectedDaySubs.subs.map((sub) => (
                <div key={sub.id} className="p-4 rounded-2xl bg-black border border-zinc-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img src={sub.logoUrl} alt={sub.name} className="w-8 h-8 object-contain" />
                      <div>
                        <div className="text-xs font-bold text-white">{sub.name}</div>
                        <div className="text-[10px] text-zinc-400">{sub.categoryName}</div>
                      </div>
                    </div>

                    <div className="text-right font-mono font-bold text-sm text-sky-400">
                      {formatAmount(sub.amount, sub.currency)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedDaySubs(null)}
              className="w-full py-2.5 rounded-xl bg-sky-400 text-black font-bold text-xs hover:bg-sky-300 transition-colors"
            >
              Done
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
