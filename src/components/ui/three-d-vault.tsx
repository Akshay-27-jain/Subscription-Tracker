'use client';

import { useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Box, Sparkles, TrendingUp, ShieldCheck, PieChart as PieChartIcon } from 'lucide-react';

export function ThreeDVault() {
  const { stats, formatAmount, currency } = useSubTrackStore();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = stats.categoryBreakdown;
  const maxAmount = Math.max(...categories.map(c => c.amount), 1);
  const total = categories.reduce((acc, c) => acc + c.amount, 0);

  return (
    <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-zinc-950 via-black to-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden select-none">
      
      {/* Background Radial Atmosphere */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <Box className="w-4 h-4" />
            <span>3D Interactive Spend Telemetry</span>
          </div>
          <h2 className="heading-font text-xl sm:text-2xl font-extrabold text-white">
            Software Spending Vault
          </h2>
          <p className="text-xs text-zinc-400">
            Interactive 3D depth breakdown across active subscription categories.
          </p>
        </div>

        <div className="flex items-baseline space-x-2 p-3 rounded-2xl bg-black border border-zinc-800/80 shrink-0">
          <span className="text-xs text-zinc-400">Total Monthly:</span>
          <span className="font-mono font-extrabold text-lg text-white">
            {formatAmount(stats.totalMonthlySpend, currency)}
          </span>
        </div>
      </div>

      {/* 3D Isometric Stage */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-6 items-end pt-4">
        
        {/* 3D Pillars Visualizer (Left 3 cols) */}
        <div className="lg:col-span-3 h-64 flex items-end justify-between gap-3 px-4 pb-4 rounded-2xl bg-black/60 border border-zinc-900 backdrop-blur-md relative overflow-hidden">
          
          {/* Cyber Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          {categories.map((cat) => {
            const heightPercent = Math.max(15, Math.min(100, (cat.amount / maxAmount) * 100));
            const percentage = total > 0 ? Math.round((cat.amount / total) * 100) : 0;
            const isHovered = activeCategory === cat.name;

            return (
              <div
                key={cat.name}
                onMouseEnter={() => setActiveCategory(cat.name)}
                onMouseLeave={() => setActiveCategory(null)}
                className="relative flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                style={{ perspective: '800px' }}
              >
                {/* Tooltip on Hover */}
                {isHovered && (
                  <div className="absolute -top-12 z-30 px-3 py-1.5 rounded-xl bg-zinc-900 border border-sky-400 text-[11px] font-bold text-white shadow-glow whitespace-nowrap animate-fade-in">
                    {cat.name}: {formatAmount(cat.amount, currency)} ({percentage}%)
                  </div>
                )}

                {/* 3D Pillar */}
                <div
                  className="w-full rounded-t-xl transition-all duration-500 relative overflow-hidden flex flex-col justify-between p-1.5"
                  style={{
                    height: `${heightPercent}%`,
                    backgroundColor: cat.color,
                    boxShadow: isHovered
                      ? `0 0 25px ${cat.color}aa, inset 0 0 15px rgba(255,255,255,0.4)`
                      : `0 4px 15px ${cat.color}44`,
                    transform: isHovered ? 'rotateX(-5deg) scale(1.05) translateZ(10px)' : 'rotateX(0deg) scale(1)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Pillar Top Cap Glow */}
                  <div className="w-full h-1 bg-white/60 rounded-full mb-1" />

                  {/* Percentage Tag inside pillar */}
                  <span className="text-[10px] font-extrabold font-mono text-black/90 text-center block">
                    {percentage}%
                  </span>
                </div>

                {/* Category Label */}
                <span className="text-[10px] font-bold text-zinc-400 truncate w-full text-center mt-2 group-hover:text-white transition-colors">
                  {cat.name.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Category Legend & Breakdown List (Right 2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs uppercase font-bold tracking-wider text-zinc-400 flex items-center space-x-1.5 mb-2">
            <PieChartIcon className="w-3.5 h-3.5 text-sky-400" />
            <span>Category Distribution</span>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {categories.map((cat) => {
              const percentage = total > 0 ? Math.round((cat.amount / total) * 100) : 0;
              const isHovered = activeCategory === cat.name;

              return (
                <div
                  key={cat.name}
                  onMouseEnter={() => setActiveCategory(cat.name)}
                  onMouseLeave={() => setActiveCategory(null)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isHovered
                      ? 'bg-zinc-900 border-sky-400/80 shadow-md scale-[1.02]'
                      : 'bg-black/80 border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <div
                      className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-xs font-semibold text-white truncate">{cat.name}</span>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-bold text-white">
                      {formatAmount(cat.amount, currency)}
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono">{percentage}%</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
