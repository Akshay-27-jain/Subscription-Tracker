'use client';

import { useState, useEffect } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { getAutoLogoUrl } from '@/lib/logo-detector';
import confetti from 'canvas-confetti';
import { X, Sparkles, Plus, Calendar, DollarSign, CreditCard, Tag, Bell, Check } from 'lucide-react';
import { Subscription } from '@/lib/types/subscription';

interface ModalAddSubscriptionProps {
  isOpen: boolean;
  onClose: () => void;
  editSub?: Subscription | null;
}

export function ModalAddSubscription({ isOpen, onClose, editSub }: ModalAddSubscriptionProps) {
  const { categories, paymentMethods, addSubscription, updateSubscription } = useSubTrackStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'YEARLY' | 'WEEKLY' | 'QUARTERLY'>('MONTHLY');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'cat-1');
  const [paymentMethodId, setPaymentMethodId] = useState(paymentMethods[0]?.id || 'pm-1');
  const [nextPaymentDate, setNextPaymentDate] = useState('');
  const [trialEndDate, setTrialEndDate] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [autoRenew, setAutoRenew] = useState(true);
  const [reminderDays, setReminderDays] = useState<number[]>([7, 1]);
  const [logoPreview, setLogoPreview] = useState('');

  useEffect(() => {
    if (editSub) {
      setName(editSub.name);
      setDescription(editSub.description || '');
      setAmount(editSub.amount.toString());
      setCurrency(editSub.currency || 'USD');
      setBillingCycle(editSub.billingCycle);
      setCategoryId(editSub.categoryId);
      setPaymentMethodId(editSub.paymentMethodId || paymentMethods[0]?.id || '');
      setNextPaymentDate(editSub.nextPaymentDate.split('T')[0]);
      setTrialEndDate(editSub.trialEndDate ? editSub.trialEndDate.split('T')[0] : '');
      setWebsiteUrl(editSub.websiteUrl || '');
      setAutoRenew(editSub.autoRenew);
      setReminderDays(editSub.reminderDays || [7, 1]);
      setLogoPreview(editSub.logoUrl || getAutoLogoUrl(editSub.name));
    } else {
      // Defaults for creation
      setName('');
      setDescription('');
      setAmount('');
      setCurrency('USD');
      setBillingCycle('MONTHLY');
      setCategoryId(categories[0]?.id || 'cat-1');
      setPaymentMethodId(paymentMethods[0]?.id || 'pm-1');
      const nextMonth = new Date();
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      setNextPaymentDate(nextMonth.toISOString().split('T')[0]);
      setTrialEndDate('');
      setWebsiteUrl('');
      setAutoRenew(true);
      setReminderDays([7, 1]);
      setLogoPreview('');
    }
  }, [editSub, isOpen, categories, paymentMethods]);

  // Update logo as user types
  const handleNameChange = (val: string) => {
    setName(val);
    setLogoPreview(getAutoLogoUrl(val, websiteUrl));
  };

  const toggleReminderDay = (day: number) => {
    if (reminderDays.includes(day)) {
      setReminderDays(reminderDays.filter(d => d !== day));
    } else {
      setReminderDays([...reminderDays, day].sort((a, b) => b - a));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount) return;

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) return;

    if (editSub) {
      updateSubscription(editSub.id, {
        name,
        description,
        amount: parsedAmount,
        currency,
        billingCycle,
        categoryId,
        paymentMethodId,
        nextPaymentDate,
        trialEndDate: trialEndDate || undefined,
        websiteUrl,
        autoRenew,
        reminderDays,
        logoUrl: logoPreview,
      });
    } else {
      addSubscription({
        name,
        description,
        amount: parsedAmount,
        currency,
        billingCycle,
        startDate: new Date().toISOString().split('T')[0],
        nextPaymentDate,
        trialEndDate: trialEndDate || undefined,
        status: 'ACTIVE',
        autoRenew,
        websiteUrl,
        categoryId,
        paymentMethodId,
        reminderDays,
        logoUrl: logoPreview,
      });

      // Fire celebratory confetti!
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-brand-bg dark:bg-brand-darkCard rounded-3xl shadow-2xl border border-brand-accent/30 dark:border-slate-700 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-brand-accent/20 dark:border-slate-700 flex items-center justify-between bg-brand-secondary/30 dark:bg-slate-900/40">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-brand-accent/20 text-brand-accent dark:text-brand-skyBlue flex items-center justify-center font-bold">
              {logoPreview ? (
                <img src={logoPreview} alt={name} className="w-6 h-6 object-contain rounded-md" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="heading-font text-lg font-bold text-brand-text dark:text-slate-100">
                {editSub ? 'Edit Subscription' : 'Add New Subscription'}
              </h2>
              <p className="text-xs text-brand-text/60 dark:text-slate-400">
                {editSub ? 'Update parameters and notification schedules' : 'Track renew dates and let AI analyze your budget'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-brand-secondary/50 dark:hover:bg-slate-800 text-brand-text/60 dark:text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          
          {/* Quick SaaS Presets Bar */}
          {!editSub && (
            <div className="space-y-2 pb-2 border-b border-zinc-800">
              <label className="block text-xs font-bold text-sky-400 uppercase tracking-wider">
                ⚡ 1-Click Popular SaaS Templates
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: 'ChatGPT Plus', amount: '20', cycle: 'MONTHLY', cat: 'cat-5', logo: 'https://cdn.worldvectorlogo.com/logos/chatgpt-6.svg' },
                  { name: 'Netflix Premium', amount: '649', cycle: 'MONTHLY', cat: 'cat-2', logo: 'https://cdn.worldvectorlogo.com/logos/netflix-3.svg' },
                  { name: 'Spotify Family', amount: '179', cycle: 'MONTHLY', cat: 'cat-2', logo: 'https://cdn.worldvectorlogo.com/logos/spotify-2.svg' },
                  { name: 'GitHub Copilot', amount: '10', cycle: 'MONTHLY', cat: 'cat-1', logo: 'https://cdn.worldvectorlogo.com/logos/github-copilot.svg' },
                  { name: 'Midjourney Pro', amount: '30', cycle: 'MONTHLY', cat: 'cat-5', logo: 'https://cdn.worldvectorlogo.com/logos/midjourney.svg' },
                  { name: 'Figma Professional', amount: '15', cycle: 'MONTHLY', cat: 'cat-4', logo: 'https://cdn.worldvectorlogo.com/logos/figma-5.svg' },
                ].map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setName(preset.name);
                      setAmount(preset.amount);
                      setBillingCycle(preset.cycle as any);
                      setCategoryId(preset.cat);
                      setLogoPreview(preset.logo);
                    }}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-sky-400 hover:scale-105 transition-all text-xs font-bold text-white shadow-sm"
                  >
                    <img src={preset.logo} alt={preset.name} className="w-3.5 h-3.5 object-contain" />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Service Name & Auto Logo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Subscription / Service Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Netflix, ChatGPT, Figma, AWS"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-skyBlue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-skyBlue"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} className="dark:bg-slate-900">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Amount & Billing Cycle */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Cost Amount *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-brand-text/50 dark:text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Billing Frequency
              </label>
              <select
                value={billingCycle}
                onChange={(e) => setBillingCycle(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              >
                <option value="MONTHLY" className="dark:bg-slate-900">Monthly</option>
                <option value="YEARLY" className="dark:bg-slate-900">Yearly</option>
                <option value="WEEKLY" className="dark:bg-slate-900">Weekly</option>
                <option value="QUARTERLY" className="dark:bg-slate-900">Quarterly</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Payment Card / Account
              </label>
              <select
                value={paymentMethodId}
                onChange={(e) => setPaymentMethodId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              >
                {paymentMethods.map((pm) => (
                  <option key={pm.id} value={pm.id} className="dark:bg-slate-900">
                    {pm.name} (•••• {pm.last4})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Renewal Date & Free Trial End Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Next Renewal Date *
              </label>
              <input
                type="date"
                required
                value={nextPaymentDate}
                onChange={(e) => setNextPaymentDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Free Trial End Date (Optional)
              </label>
              <input
                type="date"
                value={trialEndDate}
                onChange={(e) => setTrialEndDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none focus:ring-2"
              />
            </div>
          </div>

          {/* Reminder Notifications */}
          <div>
            <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-2">
              Send Renewal Alerts (Days Before Payment)
            </label>
            <div className="flex flex-wrap gap-2">
              {[30, 15, 7, 3, 1, 0].map((day) => {
                const isSelected = reminderDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleReminderDay(day)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                      isSelected
                        ? 'bg-brand-accent text-white dark:bg-brand-skyBlue dark:text-brand-darkBg border-brand-accent dark:border-brand-skyBlue shadow-sm'
                        : 'bg-white/50 dark:bg-slate-800 text-brand-text/70 dark:text-slate-400 border-brand-accent/20 dark:border-slate-700'
                    }`}
                  >
                    {day === 0 ? 'Same Day' : `${day} Days`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description & Auto Renew */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-brand-text/80 dark:text-slate-300 uppercase tracking-wider mb-1">
                Notes & Description
              </label>
              <input
                type="text"
                placeholder="e.g. Account credentials, seat count, cancellation notes"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-brand-accent/30 dark:border-slate-700 text-brand-text dark:text-slate-100 text-sm focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-brand-secondary/20 dark:bg-slate-800/40 border border-brand-accent/20">
              <div>
                <span className="text-sm font-semibold text-brand-text dark:text-slate-200">Auto-Renew Enabled</span>
                <p className="text-xs text-brand-text/60 dark:text-slate-400">Automatically charges payment method on cycle date</p>
              </div>
              <button
                type="button"
                onClick={() => setAutoRenew(!autoRenew)}
                className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                  autoRenew ? 'bg-emerald-500' : 'bg-slate-400 dark:bg-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                    autoRenew ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Submit Footer */}
          <div className="pt-4 flex items-center justify-end space-x-3 border-t border-brand-accent/20 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-brand-text/70 dark:text-slate-400 hover:bg-brand-secondary/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-brand-text dark:bg-brand-skyBlue text-brand-bg dark:text-brand-darkBg font-semibold text-sm hover:opacity-90 shadow-lg hover:shadow-glow transition-all"
            >
              {editSub ? 'Save Changes' : 'Create Subscription'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
