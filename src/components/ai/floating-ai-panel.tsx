'use client';

import React from 'react';
import { useSubTrackStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Sparkles, TrendingDown, AlertTriangle, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { playSuccessChime, playUiClick } from '@/lib/audio-effects';

export function FloatingAiPanel() {
  const { stats, formatAmount, recommendations, applyRecommendation } = useSubTrackStore();
  const pendingRecs = recommendations.filter(r => r.status === 'PENDING');

  const handleApply = (id: string) => {
    playSuccessChime();
    applyRecommendation(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative w-full rounded-3xl bg-zinc-950/80 border border-zinc-800/80 p-6 shadow-2xl backdrop-blur-xl space-y-5 select-none"
      style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Sparkles className="w-5 h-5 animate-pulse text-sky-400" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white tracking-tight">SubSphere Intelligence</h3>
            <p className="text-xs text-zinc-400">Autonomous SaaS Optimization Engine</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Health Score: {stats.healthScore}/100
        </span>
      </div>

      {/* Primary Insights Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <div className="text-[11px] text-zinc-400 font-medium">Current Monthly Outflow</div>
          <div className="text-xl font-extrabold font-mono text-white mt-1">
            You are spending {formatAmount(stats.totalMonthlySpend)}/mo
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <div className="text-[11px] text-zinc-400 font-medium">Inactive / Dormant Seats</div>
          <div className="text-xl font-extrabold text-amber-400 mt-1 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            3 items unused
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-emerald-500/20">
          <div className="text-[11px] text-zinc-400 font-medium">Monthly Savings Potential</div>
          <div className="text-xl font-extrabold font-mono text-emerald-400 mt-1">
            Save ~{formatAmount(stats.monthlySavingsPotential)}/mo
          </div>
        </div>
      </div>

      {/* AI Recommendation Actions Feed */}
      <div className="space-y-3 pt-2">
        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
          Actionable Optimizations ({pendingRecs.length})
        </h4>

        {pendingRecs.length === 0 ? (
          <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center space-y-1">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
            <div className="text-xs font-bold text-white">Portfolio Fully Optimized</div>
            <p className="text-[11px] text-zinc-400">Zero redundant seats detected.</p>
          </div>
        ) : (
          pendingRecs.slice(0, 2).map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-sky-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white">{rec.title}</div>
                <p className="text-[11px] text-zinc-400">{rec.description}</p>
              </div>

              <button
                onClick={() => handleApply(rec.id)}
                className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-black font-bold text-xs shrink-0 transition-all hover:scale-105 flex items-center space-x-1.5 shadow-md"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Save {formatAmount(rec.potentialSavings / 12, 'INR')}/mo</span>
              </button>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
