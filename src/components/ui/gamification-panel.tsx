'use client';

import { useEffect, useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { Trophy, Star, Zap, ShieldCheck, TrendingDown, Award } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  threshold: number;
  type: 'health' | 'savings' | 'subscriptions' | 'streak';
  unlocked: boolean;
}

export function GamificationPanel({ onConfetti }: { onConfetti?: () => void }) {
  const { stats } = useSubTrackStore();
  const [prevScore, setPrevScore] = useState(stats.healthScore);
  const [levelUp, setLevelUp] = useState(false);
  const [newlyUnlocked, setNewlyUnlocked] = useState<string | null>(null);

  const getRank = (score: number) => {
    if (score >= 90) return { title: 'Enterprise Auditor', color: 'text-amber-400', emoji: '👑' };
    if (score >= 75) return { title: 'Cost Slayer', color: 'text-sky-400', emoji: '⚡' };
    if (score >= 55) return { title: 'SaaS Optimizer', color: 'text-emerald-400', emoji: '🚀' };
    if (score >= 35) return { title: 'Budget Guardian', color: 'text-purple-400', emoji: '🛡️' };
    return { title: 'SaaS Novice', color: 'text-zinc-400', emoji: '🌱' };
  };

  const rank = getRank(stats.healthScore);

  const achievements: Achievement[] = [
    {
      id: 'first_save',
      title: 'First Save',
      description: 'Applied your first AI optimization',
      icon: <Star className="w-4 h-4" />,
      color: 'text-amber-400',
      threshold: 1,
      type: 'savings',
      unlocked: stats.monthlySavingsPotential > 0,
    },
    {
      id: 'health_75',
      title: 'Health Champion',
      description: 'Reached 75+ Health Score',
      icon: <ShieldCheck className="w-4 h-4" />,
      color: 'text-sky-400',
      threshold: 75,
      type: 'health',
      unlocked: stats.healthScore >= 75,
    },
    {
      id: 'cost_slayer',
      title: 'Cost Slayer',
      description: 'Potential savings exceed ₹10,000/yr',
      icon: <TrendingDown className="w-4 h-4" />,
      color: 'text-emerald-400',
      threshold: 10000,
      type: 'savings',
      unlocked: stats.monthlySavingsPotential * 12 >= 10000,
    },
    {
      id: 'master_tracker',
      title: 'Master Tracker',
      description: 'Tracking 5+ active subscriptions',
      icon: <Zap className="w-4 h-4" />,
      color: 'text-purple-400',
      threshold: 5,
      type: 'subscriptions',
      unlocked: stats.activeCount >= 5,
    },
    {
      id: 'elite_auditor',
      title: 'Elite Auditor',
      description: 'Reached perfect 90+ Health Score',
      icon: <Award className="w-4 h-4" />,
      color: 'text-amber-400',
      threshold: 90,
      type: 'health',
      unlocked: stats.healthScore >= 90,
    },
  ];

  // Detect score improvement
  useEffect(() => {
    if (stats.healthScore > prevScore) {
      setLevelUp(true);
      setTimeout(() => setLevelUp(false), 2000);
      if (onConfetti) onConfetti();
    }
    setPrevScore(stats.healthScore);
  }, [stats.healthScore]);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const progressPct = (unlockedCount / achievements.length) * 100;

  // Animated ring
  const ringRadius = 38;
  const circumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = circumference - (stats.healthScore / 100) * circumference;

  return (
    <div className="p-6 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-xl space-y-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-8 -right-8 w-40 h-40 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center space-x-3">
        <Trophy className="w-5 h-5 text-amber-400" />
        <h3 className="heading-font text-base font-bold text-white">Your Rank & Achievements</h3>
      </div>

      {/* Rank Display with Animated Ring */}
      <div className="flex items-center space-x-5">
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
            {/* Track */}
            <circle
              cx="48"
              cy="48"
              r={ringRadius}
              fill="none"
              stroke="#18181B"
              strokeWidth="8"
            />
            {/* Progress */}
            <circle
              cx="48"
              cy="48"
              r={ringRadius}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-extrabold font-mono text-white">{stats.healthScore}</span>
            <span className="text-[9px] text-zinc-400 font-bold">/ 100</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className={`text-lg font-extrabold heading-font flex items-center space-x-2 ${rank.color}`}>
            <span>{rank.emoji}</span>
            <span>{rank.title}</span>
          </div>
          <p className="text-xs text-zinc-400">SaaS Portfolio Health Score</p>
          {levelUp && (
            <div className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold animate-bounce inline-flex items-center space-x-1">
              <Zap className="w-3 h-3" />
              <span>Score Improved!</span>
            </div>
          )}
        </div>
      </div>

      {/* Achievement Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-zinc-300">Achievement Progress</span>
          <span className="text-sky-400">{unlockedCount}/{achievements.length}</span>
        </div>
        <div className="h-2 rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="grid grid-cols-5 gap-2">
        {achievements.map((a) => (
          <div
            key={a.id}
            title={a.unlocked ? a.title : `Locked: ${a.description}`}
            className={`relative flex flex-col items-center justify-center p-2 rounded-2xl border transition-all ${
              a.unlocked
                ? 'bg-zinc-900 border-zinc-700 shadow-md hover:scale-110'
                : 'bg-zinc-950 border-zinc-800 opacity-30 grayscale'
            }`}
          >
            <div className={a.unlocked ? a.color : 'text-zinc-600'}>
              {a.icon}
            </div>
            {a.unlocked && (
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
            )}
          </div>
        ))}
      </div>

      {/* Achievement Labels */}
      <div className="space-y-2">
        {achievements.filter(a => a.unlocked).slice(-2).map(a => (
          <div key={a.id} className="flex items-center space-x-3 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
            <div className={`shrink-0 ${a.color}`}>{a.icon}</div>
            <div>
              <div className="text-xs font-bold text-white">{a.title}</div>
              <div className="text-[10px] text-zinc-400">{a.description}</div>
            </div>
            <div className="ml-auto text-emerald-400 text-[10px] font-bold">✓ Unlocked</div>
          </div>
        ))}
      </div>
    </div>
  );
}
