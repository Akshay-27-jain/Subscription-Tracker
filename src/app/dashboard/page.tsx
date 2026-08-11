'use client';

import { useState, useCallback, useEffect } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { ThreeDCard } from '@/components/ui/three-d-card';
import { ThreeDVault } from '@/components/ui/three-d-vault';
import { ThreeDMoneyFlow } from '@/components/ui/three-d-money-flow';
import { FloatingAiPanel } from '@/components/ai/floating-ai-panel';
import { SubscriptionLogo } from '@/components/ui/subscription-logo';
import { GamificationPanel } from '@/components/ui/gamification-panel';
import { ConfettiCannon } from '@/components/ui/confetti-cannon';
import { CommandPalette } from '@/components/ui/command-palette';
import { ModalAddSubscription } from '@/components/ui/modal-add-subscription';
import { ScrollReveal, SkeletonCard, useCountUp } from '@/lib/ui-hooks';
import { playSuccessChime, playUiClick } from '@/lib/audio-effects';

import {
  CreditCard,
  TrendingDown,
  Sparkles,
  Calendar,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Filter,
  Zap,
  Trophy,
  BellRing,
  Command,
  Clock,
  AlertTriangle
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardOverview() {
  const { stats, recommendations, applyRecommendation, formatAmount, currency, subscriptions, userProfile } = useSubTrackStore();
  const [filterType, setFilterType] = useState<'ALL' | 'TRIALS' | 'HIGH_SPEND'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [confettiTrigger, setConfettiTrigger] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 300); }, []);

  // Animated counter values
  const monthlyRaw = Math.round(stats.totalMonthlySpend);
  const yearlyRaw  = Math.round(stats.totalYearlySpend);
  const savingsRaw = Math.round(stats.monthlySavingsPotential * 12);
  const monthlyCount = useCountUp(monthlyRaw, 1200, mounted);
  const yearlyCount  = useCountUp(yearlyRaw,  1400, mounted);
  const savingsCount = useCountUp(savingsRaw, 1000, mounted);
  const healthCount  = useCountUp(stats.healthScore, 800, mounted);

  const currencySymbol = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '¥';

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fireConfetti = useCallback(() => {
    setConfettiTrigger(true);
    setTimeout(() => setConfettiTrigger(false), 4500);
  }, []);

  const handleApplyOpt = (id: string, title: string) => {
    applyRecommendation(id);
    playSuccessChime();
    fireConfetti();
    triggerToast(`✅ Applied: ${title}`);
  };

  const displayedRenewals = stats.upcomingRenewals.filter((sub) => {
    if (filterType === 'TRIALS') return sub.trialEndDate !== undefined;
    if (filterType === 'HIGH_SPEND') return sub.amount > 3000;
    return true;
  });

  // Calculate Urgent Renewal Flag (Renewals within next 7 days)
  const urgentSub = subscriptions.find(s => {
    const d = new Date(s.nextPaymentDate).getTime() - new Date().getTime();
    const daysLeft = d / (1000 * 3600 * 24);
    return daysLeft >= 0 && daysLeft <= 7;
  });

  return (
    <div className="space-y-8 select-none pb-12">
      
      {/* Command Palette */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenAddModal={() => setAddModalOpen(true)}
      />

      {/* Add Subscription Modal */}
      <ModalAddSubscription
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      {/* Confetti Cannon */}
      <ConfettiCannon trigger={confettiTrigger} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-sky-400 text-black font-extrabold text-xs shadow-glow flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Urgent Renewal Alert Banner (if any renewal in <= 7 days) */}
      {urgentSub && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-600/10 to-zinc-950 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-pulse shadow-glow">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <AlertTriangle className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Urgent Renewal Alert • Action Required
              </div>
              <div className="text-sm font-extrabold text-white">
                <span className="text-amber-300">{urgentSub.name}</span> renews on {urgentSub.nextPaymentDate} ({formatAmount(urgentSub.amount, urgentSub.currency)})
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => { setCmdOpen(true); playUiClick(); }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all hover:scale-105"
            >
              Review or Cancel →
            </button>
          </div>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-500/20 via-blue-600/10 to-zinc-950 border border-zinc-800 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        {/* Animated bg orbs */}
        <div className="absolute -top-8 -right-8 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute -bottom-4 left-20 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>AI Subscription Engine</span>
          </div>
          <h1 className="heading-font text-2xl sm:text-4xl font-extrabold text-white">
            Welcome back, {userProfile.displayName.split(' ')[0] || userProfile.displayName}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300">
            Your SaaS portfolio is running at{' '}
            <span className="text-emerald-400 font-bold">Health Score {stats.healthScore}/100</span>.{' '}
            {pendingRecs.length} AI optimizations ready to apply.
          </p>
        </div>

        <div className="flex items-center space-x-3 relative z-10">
          <Link
            href="/dashboard/profile"
            onClick={() => playUiClick()}
            className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-zinc-900 border border-zinc-700 text-white font-bold text-xs hover:border-sky-500/50 transition-all shrink-0 hover:scale-105"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>View Achievements</span>
          </Link>
          <Link
            href="/dashboard/subscriptions"
            onClick={() => playUiClick()}
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-2xl bg-sky-400 text-black font-bold text-xs shadow-lg hover:bg-sky-300 transition-all shrink-0 hover:scale-105"
          >
            <span>View All Subscriptions</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 3D KPI TILT CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <ThreeDCard glowColor="#38BDF8" enableSound>
          <div className="p-6 space-y-2">
            <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
              <span>Total Monthly Spend</span>
              <CreditCard className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white">
              {currencySymbol}{monthlyCount.toLocaleString()}
            </div>
            <div className="text-[11px] text-zinc-400 font-medium flex items-center justify-between pt-1 border-t border-zinc-800">
              <span>{stats.activeCount} Active SaaS Tiers</span>
              <span className="text-sky-400 font-bold">Live</span>
            </div>
          </div>
        </ThreeDCard>

        <ThreeDCard glowColor="#10B981" enableSound>
          <div className="p-6 space-y-2">
            <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
              <span>Annual Run Rate</span>
              <TrendingDown className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white">
              {currencySymbol}{yearlyCount.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-400 font-medium flex items-center justify-between pt-1 border-t border-zinc-800">
              <span>Auto-Calculated</span>
              <span className="font-bold">Optimal</span>
            </div>
          </div>
        </ThreeDCard>

        <ThreeDCard glowColor="#F59E0B" enableSound>
          <div className="p-6 space-y-2">
            <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
              <span>AI Savings Potential</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-emerald-400">
              {currencySymbol}{savingsCount.toLocaleString()}/yr
            </div>
            <div className="text-[11px] text-zinc-400 font-medium flex items-center justify-between pt-1 border-t border-zinc-800">
              <span>{pendingRecs.length} Recommendations</span>
              <span className="text-amber-400 font-bold">Actionable</span>
            </div>
          </div>
        </ThreeDCard>

        <ThreeDCard glowColor="#8B5CF6" enableSound>
          <div className="p-6 space-y-2">
            <div className="flex justify-between items-center text-xs text-zinc-400 font-semibold">
              <span>Health & Trial Guard</span>
              <ShieldCheck className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white">
              {healthCount} / 100
            </div>
            <div className="text-[11px] text-amber-400 font-medium flex items-center justify-between pt-1 border-t border-zinc-800">
              <span>{stats.trialsEndingCount} Free Trial(s) Flagged</span>
              <span className="font-bold">Guarded</span>
            </div>
          </div>
        </ThreeDCard>

      </div>

      {/* PILLAR 1: MONEY FLOW ENGINE */}
      <ThreeDMoneyFlow />

      {/* SPATIAL FLOATING AI INTELLIGENCE PANEL */}
      <FloatingAiPanel />

      {/* SPEND TELEMETRY VAULT */}
      <ThreeDVault />

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: AI Recommendations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="heading-font text-xl font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-sky-400" />
              <span>AI Cost Optimization Feed</span>
            </h2>
            <Link href="/dashboard/analytics" onClick={() => playUiClick()} className="text-xs text-sky-400 hover:underline font-semibold">
              View Analytics →
            </Link>
          </div>

          <div className="space-y-4">
            {pendingRecs.length === 0 ? (
              <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-white">All Subscriptions Optimized!</div>
                <p className="text-xs text-zinc-400">No pending AI cost alerts. Your portfolio is running at peak efficiency.</p>
              </div>
            ) : (
              pendingRecs.map((rec) => (
                <ThreeDCard key={rec.id} glowColor="#10B981" enableSound>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <SubscriptionLogo src={rec.logoUrl} name={rec.subscriptionName} size={40} />
                        <div>
                          <div className="font-bold text-sm text-white">{rec.title}</div>
                          <div className="text-[11px] text-zinc-400">{rec.subscriptionName}</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-extrabold font-mono text-emerald-400">
                          Save {formatAmount(rec.potentialSavings, 'INR')}
                        </div>
                        <div className="text-[10px] text-zinc-500 font-mono">{rec.confidenceScore}% Confidence</div>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">{rec.description}</p>

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => handleApplyOpt(rec.id, rec.title)}
                        className="px-4 py-2 rounded-xl bg-sky-400 text-black font-bold text-xs hover:bg-sky-300 transition-colors shadow-md hover:scale-105 flex items-center space-x-1.5"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Apply & Save</span>
                      </button>
                    </div>
                  </div>
                </ThreeDCard>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Gamification + Upcoming Renewals */}
        <div className="space-y-6">
          
          {/* Gamification Panel */}
          <GamificationPanel onConfetti={fireConfetti} />

          {/* Upcoming Renewals Timeline */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="heading-font text-base font-bold text-white flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>Upcoming Renewals</span>
              </h2>

              {/* Quick Interactive Filter */}
              <div className="flex p-1 rounded-xl bg-zinc-900 border border-zinc-800 text-[10px] font-bold">
                {(['ALL', 'TRIALS', 'HIGH'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => { setFilterType(f === 'HIGH' ? 'HIGH_SPEND' : f); playUiClick(); }}
                    className={`px-2 py-1 rounded-lg transition-all ${
                      (f === 'HIGH' ? filterType === 'HIGH_SPEND' : filterType === f)
                        ? 'bg-sky-400 text-black'
                        : 'text-zinc-400'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-3xl bg-zinc-950 border border-zinc-800 space-y-3 shadow-xl">
              {displayedRenewals.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-400">No items match selected filter.</div>
              ) : (
                displayedRenewals.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-black border border-zinc-800/80 hover:border-sky-400/60 transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <SubscriptionLogo src={sub.logoUrl} name={sub.name} size={34} color={sub.categoryColor} />
                      <div>
                        <div className="text-xs font-bold text-white truncate w-24">{sub.name}</div>
                        <div className="text-[10px] text-zinc-400">{sub.nextPaymentDate}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-white">
                        {formatAmount(sub.amount, sub.currency)}
                      </div>
                      <div className="text-[9px] text-zinc-400">{sub.billingCycle}</div>
                    </div>
                  </div>
                ))
              )}

              <Link
                href="/dashboard/calendar"
                onClick={() => playUiClick()}
                className="block text-center py-2.5 text-xs text-sky-400 font-bold hover:underline"
              >
                Open Full Calendar View →
              </Link>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
