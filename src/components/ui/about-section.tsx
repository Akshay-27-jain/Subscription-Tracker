'use client';

import { Sparkles, ShieldCheck, TrendingDown, Target, Zap, Cpu } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">
          About SubTrack AI
        </span>
        <h2 className="heading-font text-3xl sm:text-5xl font-extrabold text-white">
          Our Mission: Zero Unnecessary Software Spend.
        </h2>
        <p className="text-base text-slate-400 leading-relaxed">
          SubTrack AI was founded by software architects and finance directors who noticed a glaring problem: modern teams bleed thousands of dollars every year on forgotten trials, idle developer licenses, and unoptimized billing cycles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Core Pillar 1 */}
        <div className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-4 hover:border-sky-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="heading-font text-xl font-bold text-white">Autonomous Telemetry</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Our AI model cross-references renewal frequencies, usage logs, and billing intervals to flag unused software seats before auto-charges strike.
          </p>
        </div>

        {/* Core Pillar 2 */}
        <div className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-4 hover:border-emerald-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <TrendingDown className="w-6 h-6" />
          </div>
          <h3 className="heading-font text-xl font-bold text-white">30% Average Savings</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            By switching monthly subscriptions to annual tiers and identifying dormant apps, users save an average of $347/year per personal stack and $4,200/year per company workspace.
          </p>
        </div>

        {/* Core Pillar 3 */}
        <div className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-4 hover:border-purple-500/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 className="heading-font text-xl font-bold text-white">Bank-Grade Privacy</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            We prioritize strict zero-trust data isolation. Your payment accounts and credentials are encrypted using AES-256 standards with zero third-party data tracking.
          </p>
        </div>

      </div>
    </section>
  );
}
