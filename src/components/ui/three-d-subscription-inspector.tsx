'use client';

import { useState } from 'react';
import { Subscription } from '@/lib/types/subscription';
import { useSubTrackStore } from '@/lib/store';
import { X, Sparkles, Calendar, CreditCard, ShieldCheck, Edit, Pause, Play, Trash2, ExternalLink, RotateCw } from 'lucide-react';

interface ThreeDSubscriptionInspectorProps {
  subscription: Subscription | null;
  onClose: () => void;
  onEdit: (sub: Subscription) => void;
}

export function ThreeDSubscriptionInspector({ subscription, onClose, onEdit }: ThreeDSubscriptionInspectorProps) {
  const { formatAmount, currency, togglePauseStatus, deleteSubscription } = useSubTrackStore();
  const [isFlipped, setIsFlipped] = useState(false);

  if (!subscription) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      
      <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#09090B] border border-zinc-800 shadow-2xl space-y-6">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-sky-400">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Interactive 3D SaaS Card</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3D FLIPPING CARD CONTAINER */}
        <div className="w-full h-64 relative cursor-pointer" style={{ perspective: '1000px' }} onClick={() => setIsFlipped(!isFlipped)}>
          <div
            className="w-full h-full relative transition-transform duration-700 preserve-3d"
            style={{
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            
            {/* FRONT SIDE (3D Credit Card) */}
            <div
              className="absolute inset-0 rounded-2xl p-6 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border-2 border-sky-400/40 shadow-glow flex flex-col justify-between overflow-hidden"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Background Cyber Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf80a_1px,transparent_1px),linear-gradient(to_bottom,#38bdf80a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-black p-2 border border-zinc-800 shrink-0">
                    <img src={subscription.logoUrl} alt={subscription.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="heading-font text-lg font-bold text-white truncate max-w-[200px]">
                      {subscription.name}
                    </h3>
                    <span className="text-[10px] text-sky-400 font-mono">{subscription.categoryName}</span>
                  </div>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                  subscription.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {subscription.status}
                </span>
              </div>

              {/* Card Body Amount */}
              <div className="relative z-10 my-auto">
                <div className="text-[11px] uppercase font-bold tracking-widest text-zinc-500">Recurring Billing</div>
                <div className="text-3xl font-extrabold font-mono text-white">
                  {formatAmount(subscription.amount, subscription.currency)}
                  <span className="text-xs text-zinc-400 font-normal"> /{subscription.billingCycle.toLowerCase()}</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex items-center justify-between text-xs text-zinc-400 relative z-10 pt-2 border-t border-zinc-900">
                <div>Next Date: <strong className="text-white">{subscription.nextPaymentDate}</strong></div>
                <div className="flex items-center space-x-1 text-sky-400 font-bold text-[11px]">
                  <RotateCw className="w-3 h-3" />
                  <span>Click to Flip Card 3D</span>
                </div>
              </div>
            </div>

            {/* BACK SIDE (3D Details & Telemetry) */}
            <div
              className="absolute inset-0 rounded-2xl p-6 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 border-2 border-sky-400/40 shadow-glow flex flex-col justify-between overflow-hidden"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <span className="text-xs font-bold text-white">Subscription Details</span>
                  <span className="text-[10px] text-zinc-400 font-mono">{subscription.paymentMethodName}</span>
                </div>

                <p className="text-xs text-zinc-300">
                  {subscription.description || 'Monitored by SubTrack AI engine with multi-stage renewal alerts.'}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-xl bg-black border border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block">Auto Renew</span>
                    <span className="font-bold text-emerald-400">{subscription.autoRenew ? 'Enabled' : 'Disabled'}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-black border border-zinc-800">
                    <span className="text-[10px] text-zinc-500 block">Reminder Days</span>
                    <span className="font-bold text-sky-400">{subscription.reminderDays.join(', ')} days before</span>
                  </div>
                </div>
              </div>

              <div className="text-center text-[10px] text-zinc-500 pt-2 border-t border-zinc-900">
                Click card again to flip back
              </div>
            </div>

          </div>
        </div>

        {/* Quick Action Controls */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <button
            onClick={() => {
              onEdit(subscription);
              onClose();
            }}
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-white hover:border-sky-400 transition-all"
          >
            <Edit className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>

          <button
            onClick={() => {
              togglePauseStatus(subscription.id);
              onClose();
            }}
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-amber-400 hover:border-amber-400 transition-all"
          >
            {subscription.status === 'PAUSED' ? <Play className="w-3.5 h-3.5 text-emerald-400" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{subscription.status === 'PAUSED' ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            onClick={() => {
              deleteSubscription(subscription.id);
              onClose();
            }}
            className="flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400 hover:bg-red-500/20 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        </div>

      </div>

    </div>
  );
}
