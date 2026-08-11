'use client';

import { useState, useEffect, useRef } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { ThreeDCard } from '@/components/ui/three-d-card';
import { ScrollReveal } from '@/lib/ui-hooks';
import {
  Sparkles,
  TrendingDown,
  ShieldCheck,
  Zap,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sliders,
  DollarSign,
  PieChart as PieChartIcon
} from 'lucide-react';

// ─── Animated SVG Donut Ring ────────────────────────────────────────────────
const RADIUS = 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~175.93

interface DonutRingProps {
  name: string;
  amount: number;
  color: string;
  percentage: number;
  formattedAmount: string;
  animate: boolean;
}

function DonutRing({ name, color, percentage, formattedAmount, animate }: DonutRingProps) {
  const target = CIRCUMFERENCE * (1 - percentage / 100);
  const dashOffset = animate ? target : CIRCUMFERENCE;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        viewBox="0 0 80 80"
        width="80"
        height="80"
        className="overflow-visible"
      >
        {/* Track */}
        <circle
          cx="40"
          cy="40"
          r={RADIUS}
          fill="none"
          stroke="#18181B"
          strokeWidth="8"
        />
        {/* Fill */}
        <circle
          cx="40"
          cy="40"
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE}`}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 40 40)"
          style={{
            transition: animate
              ? 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
              : 'none',
          }}
        />
        {/* Percentage */}
        <text
          x="40"
          y="38"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="7"
          fontWeight="bold"
          fontFamily="monospace"
        >
          {percentage.toFixed(0)}%
        </text>
        {/* Amount */}
        <text
          x="40"
          y="47"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#71717A"
          fontSize="5.5"
          fontFamily="monospace"
        >
          {formattedAmount}
        </text>
      </svg>
      <span className="text-[11px] font-semibold text-zinc-300 text-center leading-tight max-w-[72px]">
        {name}
      </span>
    </div>
  );
}

// ─── Category Spend Breakdown Section ───────────────────────────────────────
interface CategoryBreakdownProps {
  categories: { name: string; amount: number; color: string }[];
  formatAmount: (amount: number, currency: string) => string;
  currency: string;
}

function CategoryBreakdownSection({ categories, formatAmount, currency }: CategoryBreakdownProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (categories.length === 0) return null;

  const total = categories.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div ref={sectionRef}>
      <div
        className="rounded-3xl border border-zinc-800 p-8 space-y-6"
        style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}
      >
        {/* Section Header */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-violet-500/20 text-violet-400 flex items-center justify-center">
            <PieChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="heading-font text-xl font-bold text-white">
              Category Spend Breakdown
            </h2>
            <p className="text-xs text-zinc-400">
              Monthly distribution across your active subscription categories
            </p>
          </div>
        </div>

        {/* Donut rings grid — up to 4 per row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-2 justify-items-center">
          {categories.slice(0, 8).map((cat) => {
            const pct = total > 0 ? (cat.amount / total) * 100 : 0;
            return (
              <DonutRing
                key={cat.name}
                name={cat.name}
                amount={cat.amount}
                color={cat.color}
                percentage={pct}
                formattedAmount={formatAmount(cat.amount, currency)}
                animate={animated}
              />
            );
          })}
        </div>

        {/* Legend bar list */}
        <div className="space-y-2 pt-2 border-t border-zinc-800/60">
          {categories.slice(0, 8).map((cat) => {
            const pct = total > 0 ? (cat.amount / total) * 100 : 0;
            return (
              <div key={cat.name} className="flex items-center gap-3">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: cat.color }}
                />
                <span className="text-xs text-zinc-400 flex-1">{cat.name}</span>
                <div className="flex-1 h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: animated ? `${pct}%` : '0%',
                      background: cat.color,
                      transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  />
                </div>
                <span className="text-[11px] font-mono text-zinc-300 w-16 text-right">
                  {formatAmount(cat.amount, currency)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function AnalyticsPage() {
  const { stats, recommendations, applyRecommendation, dismissRecommendation, formatAmount, currency } = useSubTrackStore();
  const [simulationMultiplier, setSimulationMultiplier] = useState(100);
  const [activeTab, setActiveTab] = useState<'INSIGHTS' | 'SIMULATOR'>('INSIGHTS');
  const [appliedToast, setAppliedToast] = useState<string | null>(null);

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING');
  const appliedRecs = recommendations.filter(r => r.status === 'APPLIED');

  const monthlySavingsPotential = stats.monthlySavingsPotential;
  const simulatedAnnualSavings = (monthlySavingsPotential * 12 * (simulationMultiplier / 100));

  const handleApply = (id: string, title: string) => {
    applyRecommendation(id);
    setAppliedToast(`Applied: ${title}`);
    setTimeout(() => setAppliedToast(null), 3000);
  };

  return (
    <div className="space-y-8 select-none pb-12">

      {/* Toast Confirmation */}
      {appliedToast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-sky-400 text-black font-extrabold text-xs shadow-glow flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{appliedToast}</span>
        </div>
      )}

      {/* Header Bar */}
      <ScrollReveal direction="up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>3D Autonomous AI Telemetry</span>
            </div>
            <h1 className="heading-font text-2xl sm:text-3xl font-extrabold text-white">
              AI &amp; Analytics Engine
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Real-time portfolio health monitoring, 12-month cashflow projections, and 1-click savings optimization.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex p-1 rounded-2xl bg-[#09090B] border border-zinc-800 text-xs font-bold shrink-0">
            <button
              onClick={() => setActiveTab('INSIGHTS')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'INSIGHTS' ? 'bg-sky-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              AI Insights
            </button>
            <button
              onClick={() => setActiveTab('SIMULATOR')}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeTab === 'SIMULATOR' ? 'bg-sky-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              3D Savings Simulator ✨
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* 3D KPI TILT CARDS — ThreeDCard stays here */}
      <ScrollReveal direction="up" delay={100}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          {/* Card 1: Health Score */}
          <ThreeDCard glowColor="#10B981">
            <div className="p-6 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
                <span>SaaS Health Score</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-white">
                {stats.healthScore} <span className="text-xs text-zinc-400 font-normal">/ 100</span>
              </div>
              <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden mt-2">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                  style={{ width: `${stats.healthScore}%` }}
                />
              </div>
            </div>
          </ThreeDCard>

          {/* Card 2: Annual Savings Potential */}
          <ThreeDCard glowColor="#38BDF8">
            <div className="p-6 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
                <span>Identified Annual Savings</span>
                <Sparkles className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-emerald-400">
                {formatAmount(monthlySavingsPotential * 12, currency)}
              </div>
              <p className="text-[11px] text-zinc-400">
                Across {pendingRecs.length} active AI optimization flags
              </p>
            </div>
          </ThreeDCard>

          {/* Card 3: Applied Optimizations */}
          <ThreeDCard glowColor="#F59E0B">
            <div className="p-6 space-y-2">
              <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
                <span>Optimizations Applied</span>
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-white">
                {appliedRecs.length}
              </div>
              <p className="text-[11px] text-zinc-400">
                Total lifetime actions taken by user
              </p>
            </div>
          </ThreeDCard>

        </div>
      </ScrollReveal>

      {/* SIMULATOR TAB or AI INSIGHTS */}
      <ScrollReveal direction="up" delay={150}>
        {activeTab === 'SIMULATOR' ? (
          /* ── Flat dark panel (ThreeDCard removed) ── */
          <div
            className="rounded-3xl border border-zinc-800 p-8 space-y-6"
            style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h2 className="heading-font text-xl font-bold text-white">
                  Interactive 12-Month Cashflow Savings Simulator
                </h2>
                <p className="text-xs text-zinc-400">
                  Drag the slider below to simulate how applying recommended optimizations reduces annual software overhead in {currency}.
                </p>
              </div>
            </div>

            {/* Slider Control */}
            <div className="p-6 rounded-2xl bg-black border border-zinc-900 space-y-4">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-zinc-300">Optimization Adoption Rate:</span>
                <span className="font-mono text-sky-400 text-sm">{simulationMultiplier}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={simulationMultiplier}
                onChange={(e) => setSimulationMultiplier(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                <span>0% (No Action)</span>
                <span>50% (Partial Adoption)</span>
                <span>100% (Full AI Optimization)</span>
              </div>
            </div>

            {/* Simulated Result Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-teal-600/10 to-black border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase font-bold tracking-wider text-emerald-400">Simulated 1-Year Savings</div>
                <div className="text-3xl font-extrabold font-mono text-white mt-1">
                  {formatAmount(simulatedAnnualSavings, currency)}
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">Projected net cash retained over 12 months</div>
              </div>

              <button
                onClick={() => {
                  pendingRecs.forEach(r => applyRecommendation(r.id));
                  setAppliedToast('All AI optimizations applied successfully!');
                  setTimeout(() => setAppliedToast(null), 3000);
                }}
                className="px-6 py-3 rounded-2xl bg-sky-400 text-black font-bold text-xs shadow-lg hover:bg-sky-300 transition-all shrink-0 hover:scale-105"
              >
                Apply All Optimizations Now
              </button>
            </div>
          </div>
        ) : (
          /* ── AI INSIGHTS FEED ── */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="heading-font text-xl font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-sky-400" />
                <span>Pending Action Flags ({pendingRecs.length})</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingRecs.length === 0 ? (
                <div className="md:col-span-2 p-8 rounded-3xl bg-[#09090B] border border-zinc-900 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="text-sm font-bold text-white">No Action Flags Pending</div>
                  <p className="text-xs text-zinc-400">Your SaaS stack is running at maximum efficiency with zero waste.</p>
                </div>
              ) : (
                pendingRecs.map((rec) => (
                  /* ── Flat card per rec (ThreeDCard removed) ── */
                  <div
                    key={rec.id}
                    className="rounded-3xl border border-zinc-800 p-6 space-y-4 flex flex-col justify-between h-full hover:border-sky-500/40 transition-all cursor-pointer"
                    style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-2xl bg-black p-2 border border-zinc-800 shrink-0">
                            <img src={rec.logoUrl} alt={rec.subscriptionName} className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <div className="font-bold text-sm text-white">{rec.subscriptionName}</div>
                            <div className="text-[10px] text-zinc-400 font-mono">{rec.type}</div>
                          </div>
                        </div>

                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400">
                          {rec.confidenceScore}% Score
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-sky-400">{rec.title}</h3>
                      <p className="text-xs text-zinc-300 leading-relaxed">{rec.description}</p>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-zinc-500 block">Est. Annual Savings</span>
                        <span className="font-mono font-extrabold text-sm text-emerald-400">
                          {formatAmount(rec.potentialSavings, 'INR')}
                        </span>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => dismissRecommendation(rec.id)}
                          className="px-3 py-1.5 rounded-xl bg-zinc-900 text-zinc-400 text-xs font-bold hover:text-white"
                        >
                          Dismiss
                        </button>
                        <button
                          onClick={() => handleApply(rec.id, rec.title)}
                          className="px-4 py-1.5 rounded-xl bg-sky-400 text-black font-bold text-xs hover:bg-sky-300 transition-colors shadow-md"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </ScrollReveal>

      {/* ── CATEGORY SPEND BREAKDOWN — Animated SVG Donuts ── */}
      <ScrollReveal direction="up" delay={200}>
        <CategoryBreakdownSection
          categories={stats.categoryBreakdown}
          formatAmount={formatAmount}
          currency={currency}
        />
      </ScrollReveal>

    </div>
  );
}
