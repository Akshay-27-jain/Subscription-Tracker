'use client';

import { useState } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { ThreeDCard } from '@/components/ui/three-d-card';
import { ScrollReveal } from '@/lib/ui-hooks';
import {
  BellRing,
  Mail,
  MessageSquare,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Send,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export default function RemindersPage() {
  const { subscriptions, formatAmount, currency } = useSubTrackStore();
  const [testSent, setTestSent] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(true);

  const [selectedInterval, setSelectedInterval] = useState<number>(7);

  const activeSubs = subscriptions.filter(s => s.status === 'ACTIVE');

  const handleTestDispatch = () => {
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3500);
  };

  const reminderStages = [
    { days: 30, label: '30 Days Before', desc: 'Early heads-up for annual renewals & high-value contracts.' },
    { days: 15, label: '15 Days Before', desc: 'Mid-term reminder to review seat usage & upgrade/downgrade.' },
    { days: 7, label: '7 Days Before', desc: 'Critical alert stage. Decision point to cancel or continue.' },
    { days: 3, label: '3 Days Before', desc: 'Trial end alert. Prevents accidental auto-charge.' },
    { days: 1, label: '1 Day Before', desc: 'Final warning before card transaction dispatches.' },
    { days: 0, label: 'Renewal Day (0d)', desc: 'Instant charge confirmation & receipt log.' },
  ];

  return (
    <div className="space-y-8 select-none pb-12">
      
      {/* Test Notification Toast */}
      {testSent && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-sky-400 text-black font-extrabold text-xs shadow-glow flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>Test Notification Dispatched to akshay@subtrack.ai & In-App!</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <BellRing className="w-4 h-4" />
            <span>Multi-Stage Dispatch Engine</span>
          </div>
          <h1 className="heading-font text-2xl sm:text-3xl font-extrabold text-white">
            Reminders & Alert Center
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Configure multi-channel reminder stages (Email, In-App, Slack) to prevent surprise charges.
          </p>
        </div>

        <button
          onClick={handleTestDispatch}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-sky-400 text-black font-bold text-xs shadow-lg hover:bg-sky-300 transition-all shrink-0 hover:scale-105"
        >
          <Send className="w-4 h-4" />
          <span>Dispatch Test Alert</span>
        </button>
      </div>

      {/* 3D CHANNEL CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Channel 1: Email */}
        <ThreeDCard glowColor="#38BDF8">
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Email Alerts</h3>
                  <p className="text-[10px] text-zinc-400">akshay@subtrack.ai</p>
                </div>
              </div>

              <input
                type="checkbox"
                checked={emailEnabled}
                onChange={(e) => setEmailEnabled(e.target.checked)}
                className="rounded accent-sky-400 w-4 h-4 cursor-pointer"
              />
            </div>
            <p className="text-xs text-zinc-300">
              HTML receipts, trial countdown warnings, and monthly spending digests.
            </p>
          </div>
        </ThreeDCard>

        {/* Channel 2: Push Notifications */}
        <ThreeDCard glowColor="#10B981">
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">In-App Push</h3>
                  <p className="text-[10px] text-zinc-400">Browser & Mobile</p>
                </div>
              </div>

              <input
                type="checkbox"
                checked={pushEnabled}
                onChange={(e) => setPushEnabled(e.target.checked)}
                className="rounded accent-sky-400 w-4 h-4 cursor-pointer"
              />
            </div>
            <p className="text-xs text-zinc-300">
              Real-time browser popups 24 hours before any credit card auto-charge.
            </p>
          </div>
        </ThreeDCard>

        {/* Channel 3: Slack Webhook */}
        <ThreeDCard glowColor="#F59E0B">
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Slack Webhook</h3>
                  <p className="text-[10px] text-zinc-400">#finance-alerts</p>
                </div>
              </div>

              <input
                type="checkbox"
                checked={slackEnabled}
                onChange={(e) => setSlackEnabled(e.target.checked)}
                className="rounded accent-sky-400 w-4 h-4 cursor-pointer"
              />
            </div>
            <p className="text-xs text-zinc-300">
              Broadband notifications to corporate team chat for shared licenses.
            </p>
          </div>
        </ThreeDCard>

      </div>

      {/* FLAT REMINDER STAGES TIMELINE (no 3D — long content, avoids distortion) */}
      <div className="rounded-3xl border border-zinc-800 p-8 space-y-6" style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="heading-font text-xl font-bold text-white">
                  Interactive Alert Interval Stages
                </h2>
                <p className="text-xs text-zinc-400">
                  Select an interval stage to view subscriptions scheduled for dispatch.
                </p>
              </div>
            </div>
          </div>

          {/* Stage Buttons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {reminderStages.map((stage) => {
              const isSelected = selectedInterval === stage.days;
              return (
                <button
                  key={stage.days}
                  onClick={() => setSelectedInterval(stage.days)}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    isSelected
                      ? 'bg-sky-400 text-black border-sky-400 shadow-glow font-bold scale-105'
                      : 'bg-black border-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  <div className="text-sm font-extrabold font-mono">{stage.days}d</div>
                  <div className="text-[10px] mt-0.5">{stage.label}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail Box */}
          <div className="p-6 rounded-2xl bg-black border border-zinc-900 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <span className="text-xs font-bold text-white">
                Subscriptions Monitored at {selectedInterval} Days Before Renewal
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">
                {activeSubs.length} Active Monitored
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeSubs.slice(0, 4).map((sub) => (
                <div key={sub.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={sub.logoUrl} alt={sub.name} className="w-6 h-6 object-contain" />
                    <div>
                      <div className="text-xs font-bold text-white">{sub.name}</div>
                      <div className="text-[10px] text-zinc-500">{sub.nextPaymentDate}</div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-xs text-sky-400">
                    {formatAmount(sub.amount, sub.currency)}
                  </div>
                </div>
              ))}
            </div>
          </div>

      </div>

    </div>
  );
}
