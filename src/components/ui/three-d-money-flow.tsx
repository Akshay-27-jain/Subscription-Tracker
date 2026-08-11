'use client';

import { useState, useRef, useEffect } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet,
  TrendingUp,
  CreditCard,
  Sparkles,
  ArrowRight,
  PieChart,
  Edit3,
  CheckCircle2,
  DollarSign,
  Plus,
  Trash2,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import { playSuccessChime, playUiClick } from '@/lib/audio-effects';

export function ThreeDMoneyFlow() {
  const { stats, currency, formatAmount, userProfile, setMonthlyIncome, updateIncomeSources } = useSubTrackStore();
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [tempIncome, setTempIncome] = useState(userProfile.monthlyIncome || 165000);
  const [incomeSourcesList, setIncomeSourcesList] = useState(
    userProfile.incomeSources && userProfile.incomeSources.length > 0
      ? userProfile.incomeSources
      : [
          { id: 'inc-1', name: 'Primary Salary', amount: 130000, type: 'SALARY' as const },
          { id: 'inc-2', name: 'Freelance & Side Business', amount: 35000, type: 'FREELANCE' as const },
        ]
  );
  const [activeCategoryHover, setActiveCategoryHover] = useState<string | null>(null);

  // Sync temp income with user profile when profile changes
  useEffect(() => {
    setTempIncome(userProfile.monthlyIncome || 165000);
  }, [userProfile.monthlyIncome]);

  const handleSaveIncome = () => {
    playSuccessChime();
    const total = incomeSourcesList.reduce((acc, item) => acc + Number(item.amount), 0);
    updateIncomeSources(incomeSourcesList);
    setMonthlyIncome(total);
    setIsEditingIncome(false);
  };

  const handleAddSource = () => {
    playUiClick();
    setIncomeSourcesList([
      ...incomeSourcesList,
      { id: 'inc-' + Date.now(), name: 'New Stream', amount: 10000, type: 'OTHER' }
    ]);
  };

  const handleRemoveSource = (id: string) => {
    playUiClick();
    if (incomeSourcesList.length <= 1) return;
    setIncomeSourcesList(incomeSourcesList.filter(s => s.id !== id));
  };

  const categories = stats.categoryBreakdown.length > 0 ? stats.categoryBreakdown : [
    { name: 'AI & Tools', amount: stats.totalMonthlySpend * 0.35, color: '#38BDF8' },
    { name: 'Cloud & Hosting', amount: stats.totalMonthlySpend * 0.25, color: '#818CF8' },
    { name: 'Entertainment', amount: stats.totalMonthlySpend * 0.20, color: '#34D399' },
    { name: 'Fitness & Health', amount: stats.totalMonthlySpend * 0.20, color: '#F43F5E' },
  ];

  const totalSpend = stats.totalMonthlySpend;
  const income = stats.monthlyIncome;
  const netSavings = stats.netSavings;
  const retention = stats.incomeRetentionRate;

  return (
    <div className="relative w-full rounded-2xl bg-zinc-950/80 border border-zinc-800/80 p-6 shadow-2xl backdrop-blur-xl overflow-hidden select-none">
      {/* Background Animated Gradient Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-indigo-950/10 to-transparent pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-sky-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/60">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              PILLAR 1 — 3D MONEY FLOW
            </span>
            <span className="text-xs text-zinc-500 font-medium hidden sm:inline">• See where your money goes</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
            Cash Outflow & Subscription Stream
          </h2>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => { playUiClick(); setIsEditingIncome(true); }}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-200 border border-zinc-700/60 transition-all hover:scale-105 active:scale-95"
          >
            <Edit3 className="w-3.5 h-3.5 text-sky-400" />
            <span>Configure Income ({formatAmount(userProfile.monthlyIncome || 165000)})</span>
          </button>
        </div>
      </div>

      {/* Financial Health Snapshot Bar */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        {/* Income Card */}
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-emerald-500/20 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
            <span className="flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-emerald-400" />
              Total Monthly Income
            </span>
            <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Inflow</span>
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5 font-mono tracking-tight">
            {formatAmount(income)}
          </p>
          <div className="mt-2 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>{incomeSourcesList.length} Income Sources</span>
            <span className="text-emerald-400 font-semibold">100% Capacity</span>
          </div>
        </div>

        {/* Subscriptions Outflow Card */}
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-sky-500/20 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-sky-400" />
              Subscription Outflow
            </span>
            <span className="text-[10px] uppercase font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
              {stats.spendingRatio}% of Income
            </span>
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5 font-mono tracking-tight">
            {formatAmount(totalSpend)}
          </p>
          <div className="mt-2 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>{stats.activeCount} Active Plans</span>
            <span className="text-sky-400 font-semibold">{categories.length} Categories</span>
          </div>
        </div>

        {/* Net Retained Savings Card */}
        <div className="p-4 rounded-xl bg-zinc-900/60 border border-indigo-500/20 backdrop-blur-md">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              Net Disposable Income
            </span>
            <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
              {retention}% Retained
            </span>
          </div>
          <p className="text-2xl font-extrabold text-white mt-1.5 font-mono tracking-tight">
            {formatAmount(netSavings)}
          </p>
          <div className="mt-2 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>After Recurring Costs</span>
            <span className="text-indigo-400 font-semibold">Safe Surplus</span>
          </div>
        </div>
      </div>

      {/* 3D Visual Flow Matrix Diagram */}
      <div className="relative z-10 mt-6 p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
        <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6 text-center flex items-center justify-center gap-2">
          <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
          <span>Interactive 3D Cashflow Stream Matrix</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-center">
          
          {/* LEFT: Income Stream Nodes */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> Income Sources
            </h4>
            {incomeSourcesList.map((inc) => (
              <motion.div
                key={inc.id}
                whileHover={{ scale: 1.02, x: 4 }}
                className="p-3 rounded-xl bg-zinc-900 border border-emerald-500/30 flex items-center justify-between shadow-lg"
              >
                <div>
                  <p className="text-xs font-bold text-white">{inc.name}</p>
                  <p className="text-[10px] text-zinc-400 capitalize">{inc.type.toLowerCase()}</p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {formatAmount(inc.amount)}
                </span>
              </motion.div>
            ))}
          </div>

          {/* MIDDLE: Central SubSphere Processing Core */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center my-4 lg:my-0 relative py-6">
            
            {/* Pulsing Central Node */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="relative w-36 h-36 rounded-full border-2 border-dashed border-sky-500/40 flex items-center justify-center p-2"
            >
              <div className="absolute inset-0 rounded-full bg-sky-500/10 blur-xl animate-pulse" />
            </motion.div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-sky-500 via-indigo-500 to-emerald-500 p-0.5 shadow-2xl flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-zinc-950 flex flex-col items-center justify-center p-2">
                  <Sparkles className="w-6 h-6 text-sky-400 animate-bounce" />
                  <span className="text-[10px] font-extrabold text-white tracking-wider uppercase mt-0.5">SubSphere</span>
                </div>
              </div>
            </div>

            {/* Stream Stats overlay below core */}
            <div className="mt-4 text-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                <span className="text-zinc-300 font-medium">Processing Flow:</span>
                <span className="text-white font-mono font-bold">{stats.spendingRatio}% Stream</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Subscription Spending Category Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <PieChart className="w-3.5 h-3.5" /> Spending Channels
            </h4>
            {categories.slice(0, 4).map((cat, idx) => {
              const catPercent = totalSpend > 0 ? Math.round((cat.amount / totalSpend) * 100) : 0;
              return (
                <motion.div
                  key={cat.name + idx}
                  whileHover={{ scale: 1.02, x: -4 }}
                  onHoverStart={() => setActiveCategoryHover(cat.name)}
                  onHoverEnd={() => setActiveCategoryHover(null)}
                  className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-sky-500/40 transition-all shadow-lg flex items-center justify-between"
                  style={{ borderLeftColor: cat.color || '#38BDF8', borderLeftWidth: '3px' }}
                >
                  <div className="truncate mr-2">
                    <p className="text-xs font-bold text-white truncate">{cat.name}</p>
                    <div className="w-24 h-1.5 rounded-full bg-zinc-800 mt-1 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${catPercent}%`, backgroundColor: cat.color || '#38BDF8' }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-zinc-200 block">
                      {formatAmount(cat.amount)}
                    </span>
                    <span className="text-[10px] font-semibold text-zinc-500">{catPercent}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Configure Income Modal */}
      <AnimatePresence>
        {isEditingIncome && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Configure Monthly Income</h3>
                    <p className="text-xs text-zinc-400">Adjust income streams for 3D Money Flow telemetry</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                {incomeSourcesList.map((src, index) => (
                  <div key={src.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Stream #{index + 1}</span>
                      {incomeSourcesList.length > 1 && (
                        <button
                          onClick={() => handleRemoveSource(src.id)}
                          className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-medium text-zinc-400 block mb-1">Source Title</label>
                        <input
                          type="text"
                          value={src.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            setIncomeSourcesList(incomeSourcesList.map(s => s.id === src.id ? { ...s, name: val } : s));
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-medium text-zinc-400 block mb-1">Monthly Amount</label>
                        <input
                          type="number"
                          value={src.amount}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            setIncomeSourcesList(incomeSourcesList.map(s => s.id === src.id ? { ...s, amount: val } : s));
                          }}
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={handleAddSource}
                  className="w-full py-2.5 rounded-xl border border-dashed border-zinc-700 hover:border-sky-500/60 text-xs font-semibold text-sky-400 hover:bg-sky-500/5 transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Income Stream</span>
                </button>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <div className="text-xs text-zinc-400">
                  Total Income: <span className="font-bold text-emerald-400 font-mono">{formatAmount(incomeSourcesList.reduce((a, c) => a + Number(c.amount), 0))}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsEditingIncome(false)}
                    className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveIncome}
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-bold text-zinc-950 shadow-lg shadow-emerald-500/20"
                  >
                    Save & Update Flow
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
