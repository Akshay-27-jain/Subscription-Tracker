'use client';

import { useState } from 'react';
import { Sparkles, DollarSign, TrendingDown, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function ROICalculator() {
  const [subCount, setSubCount] = useState(12);
  const [avgSpendPerSub, setAvgSpendPerSub] = useState(35);

  const totalMonthly = subCount * avgSpendPerSub;
  const totalYearly = totalMonthly * 12;

  // Average SubTrack AI savings rate is ~28% (switching annual, cancelling dormant trials, eliminating duplicate seats)
  const estimatedSavings = Math.round(totalYearly * 0.28);
  const ROI = Math.round((estimatedSavings / 99) * 100); // 99/yr Pro plan

  return (
    <div id="calculator" className="relative p-8 rounded-3xl bg-brand-bg/60 dark:bg-brand-darkCard/80 border border-brand-accent/30 dark:border-brand-skyBlue/20 shadow-2xl backdrop-blur-xl max-w-4xl mx-auto">
      
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-accent/20 dark:bg-brand-skyBlue/20 text-brand-accent dark:text-brand-skyBlue border border-brand-accent/30">
          Interactive ROI Calculator
        </span>
        <h2 className="heading-font text-3xl font-bold text-brand-text dark:text-slate-100 mt-3">
          How much will you save with SubTrack AI?
        </h2>
        <p className="text-sm text-brand-text/70 dark:text-slate-400 mt-2">
          Adjust the sliders below based on your personal or company stack.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Sliders Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-text/80 dark:text-slate-300">
                Number of Active Subscriptions
              </label>
              <span className="px-3 py-1 rounded-lg bg-brand-accent/20 dark:bg-brand-skyBlue/20 text-brand-text dark:text-slate-100 font-mono font-bold text-sm">
                {subCount} subscriptions
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="50"
              value={subCount}
              onChange={(e) => setSubCount(parseInt(e.target.value))}
              className="w-full h-2 rounded-lg bg-brand-secondary/60 dark:bg-slate-700 accent-brand-accent dark:accent-brand-skyBlue cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-text/80 dark:text-slate-300">
                Avg. Spend per Subscription / Month
              </label>
              <span className="px-3 py-1 rounded-lg bg-brand-accent/20 dark:bg-brand-skyBlue/20 text-brand-text dark:text-slate-100 font-mono font-bold text-sm">
                ${avgSpendPerSub}/mo
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={avgSpendPerSub}
              onChange={(e) => setAvgSpendPerSub(parseInt(e.target.value))}
              className="w-full h-2 rounded-lg bg-brand-secondary/60 dark:bg-slate-700 accent-brand-accent dark:accent-brand-skyBlue cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-brand-secondary/30 dark:bg-slate-900/60 border border-brand-accent/20 dark:border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-brand-text/70 dark:text-slate-400">
              <span>Total Current Monthly Spend:</span>
              <span className="font-bold text-brand-text dark:text-slate-200 font-mono">${totalMonthly.toLocaleString()}/mo</span>
            </div>
            <div className="flex justify-between text-xs text-brand-text/70 dark:text-slate-400">
              <span>Total Current Annual Spend:</span>
              <span className="font-bold text-brand-text dark:text-slate-200 font-mono">${totalYearly.toLocaleString()}/yr</span>
            </div>
          </div>
        </div>

        {/* Output Savings Result Card */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-accent/20 via-brand-card/40 to-brand-secondary/40 dark:from-brand-steelBlue/30 dark:to-slate-900 border border-brand-accent/30 dark:border-brand-skyBlue/30 shadow-xl text-center space-y-4">
          <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-1">
            <Sparkles className="w-8 h-8 animate-spin-slow" />
          </div>

          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-brand-text/60 dark:text-slate-400">
              Estimated Yearly Savings
            </span>
            <div className="heading-font text-4xl sm:text-5xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
              ${estimatedSavings.toLocaleString()}
            </div>
            <span className="text-xs font-semibold text-brand-text/70 dark:text-slate-300">
              That&apos;s a <span className="text-emerald-600 dark:text-emerald-400 font-bold">{ROI}% ROI</span> on SubTrack AI Pro!
            </span>
          </div>

          <Link
            href="/dashboard"
            className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-brand-text dark:bg-brand-skyBlue text-brand-bg dark:text-brand-darkBg font-bold text-sm hover:opacity-90 shadow-lg transition-all"
          >
            <span>Start Saving Today</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
