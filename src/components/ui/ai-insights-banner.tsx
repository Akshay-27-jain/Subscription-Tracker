'use client';

import { useSubTrackStore } from '@/lib/store';
import { Sparkles, TrendingDown, AlertTriangle, CheckCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export function AIInsightsBanner() {
  const { recommendations, applyRecommendation, dismissRecommendation, stats } = useSubTrackStore();

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING');

  if (pendingRecs.length === 0) {
    return (
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-brand-card/20 dark:from-emerald-950/40 dark:to-slate-800/60 border border-emerald-500/30 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-text dark:text-slate-100">
              Subscription Portfolio Fully Optimized!
            </h4>
            <p className="text-xs text-brand-text/70 dark:text-slate-300">
              SubTrack AI algorithm continuously monitors your billing cycles for price changes and unused seats.
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
          Health Score: 100/100
        </span>
      </div>
    );
  }

  const topRec = pendingRecs[0];

  const handleApply = (id: string) => {
    applyRecommendation(id);
    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.7 }
    });
  };

  return (
    <div className="relative overflow-hidden p-5 rounded-2xl bg-gradient-to-r from-brand-accent/15 via-brand-card/30 to-brand-secondary/40 dark:from-brand-steelBlue/20 dark:via-brand-darkCard dark:to-slate-900 border border-brand-accent/30 dark:border-brand-skyBlue/30 shadow-lg">
      
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-skyBlue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
        
        {/* Recommendation Content */}
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-brand-accent to-brand-card dark:from-brand-steelBlue dark:to-brand-skyBlue text-white dark:text-brand-darkBg font-bold shrink-0 shadow-md">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-accent/20 dark:bg-brand-skyBlue/20 text-brand-accent dark:text-brand-skyBlue border border-brand-accent/30">
                AI Recommendation • {topRec.confidenceScore}% Match
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Save ${topRec.potentialSavings}/yr
              </span>
            </div>

            <h3 className="text-base font-bold text-brand-text dark:text-slate-100 mt-1">
              {topRec.title}
            </h3>
            <p className="text-xs text-brand-text/80 dark:text-slate-300 max-w-2xl mt-0.5">
              {topRec.description}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0 self-end md:self-center">
          <button
            onClick={() => dismissRecommendation(topRec.id)}
            className="px-4 py-2 rounded-xl text-xs font-medium text-brand-text/60 dark:text-slate-400 hover:bg-brand-secondary/40 transition-colors"
          >
            Dismiss
          </button>

          <button
            onClick={() => handleApply(topRec.id)}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-all transform hover:scale-105"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Apply Optimization</span>
          </button>
        </div>

      </div>
    </div>
  );
}
