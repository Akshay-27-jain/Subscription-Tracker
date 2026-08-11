'use client';

import { useState, useEffect } from 'react';
import { Subscription, Category, PaymentMethod, AIRecommendation, FilterOptions } from './types/subscription';
import { INITIAL_SUBSCRIPTIONS, INITIAL_CATEGORIES, INITIAL_PAYMENT_METHODS, INITIAL_AI_RECOMMENDATIONS } from './mock-data';
import { getAutoLogoUrl } from './logo-detector';

const STORAGE_KEY_SUBS = 'subsphere_subscriptions_v2';
const STORAGE_KEY_CATS = 'subsphere_categories_v2';
const STORAGE_KEY_RECS = 'subsphere_recommendations_v2';
const STORAGE_KEY_THEME = 'subsphere_theme_mode_v2';
const STORAGE_KEY_CURRENCY = 'subsphere_currency_v2';
const STORAGE_KEY_PROFILE = 'subsphere_user_profile_v2';
const STORAGE_KEY_INCOME = 'subsphere_monthly_income_v1';

export type ThemeMode = 'dark' | 'light' | 'system';

export interface UserProfile {
  displayName: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  bio: string;
  avatarType: 'initials' | 'anime';
  selectedAnimeId: string;
  selectedAvatarIdx: number;
  selectedAccent: string;
  monthlyIncome: number;
  incomeSources: { id: string; name: string; amount: number; type: 'SALARY' | 'FREELANCE' | 'INVESTMENT' | 'OTHER' }[];
}

const DEFAULT_PROFILE: UserProfile = {
  displayName: 'Akshay Jain',
  email: 'akshay@subsphere.os',
  phone: '+91 98765 43210',
  company: 'SubSphere OS',
  location: 'Mumbai, India',
  bio: 'Tech entrepreneur & SubSphere OS pioneer. Tracking 20+ active subscriptions.',
  avatarType: 'anime',
  selectedAnimeId: 'cyber-samurai',
  selectedAvatarIdx: 0,
  selectedAccent: '#38BDF8',
  monthlyIncome: 165000,
  incomeSources: [
    { id: 'inc-1', name: 'Primary Tech Salary', amount: 130000, type: 'SALARY' },
    { id: 'inc-2', name: 'Consulting & Side Projects', amount: 35000, type: 'FREELANCE' },
  ],
};

// Exchange rates normalized against USD with dynamic API fallback
export const EXCHANGE_RATES: Record<string, number> = {
  USD: 1.0,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 155.0,
};

export const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
  const fromRate = EXCHANGE_RATES[fromCurrency] || 1.0;
  const toRate = EXCHANGE_RATES[toCurrency] || 1.0;
  const inUSD = amount / fromRate;
  const converted = inUSD * toRate;
  return Math.round(converted * 100) / 100;
}

export function formatCurrencyValue(amount: number, currencyCode: string): string {
  const symbol = CURRENCY_SYMBOLS[currencyCode] || '$';
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

class SubscriptionStore {
  private subscriptions: Subscription[] = [];
  private categories: Category[] = INITIAL_CATEGORIES;
  private paymentMethods: PaymentMethod[] = INITIAL_PAYMENT_METHODS;
  private recommendations: AIRecommendation[] = INITIAL_AI_RECOMMENDATIONS;
  private themeMode: ThemeMode = 'dark';
  private currency: string = 'INR';
  private userProfile: UserProfile = DEFAULT_PROFILE;
  private listeners: Set<() => void> = new Set();
  private isLoaded: boolean = false;
  private isLiveRatesFetched: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.loadFromStorage();
      this.fetchLiveExchangeRates();
      this.setupSystemThemeListener();
    }
  }

  private setupSystemThemeListener() {
    if (typeof window !== 'undefined' && window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (this.themeMode === 'system') {
          this.applyTheme();
          this.notify();
        }
      });
    }
  }

  private async fetchLiveExchangeRates() {
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (res.ok) {
        const data = await res.json();
        if (data && data.rates) {
          if (data.rates.INR) EXCHANGE_RATES.INR = data.rates.INR;
          if (data.rates.EUR) EXCHANGE_RATES.EUR = data.rates.EUR;
          if (data.rates.GBP) EXCHANGE_RATES.GBP = data.rates.GBP;
          if (data.rates.JPY) EXCHANGE_RATES.JPY = data.rates.JPY;
          this.isLiveRatesFetched = true;
          this.notify();
        }
      }
    } catch (e) {
      console.warn('Using static exchange rates fallback');
    }
  }

  private loadFromStorage() {
    try {
      const savedSubs = localStorage.getItem(STORAGE_KEY_SUBS);
      if (savedSubs) {
        this.subscriptions = JSON.parse(savedSubs);
      } else {
        this.subscriptions = INITIAL_SUBSCRIPTIONS;
        this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
      }

      this.mergeDuplicatesInternal();

      const savedCats = localStorage.getItem(STORAGE_KEY_CATS);
      if (savedCats) {
        this.categories = JSON.parse(savedCats);
      }

      const savedRecs = localStorage.getItem(STORAGE_KEY_RECS);
      if (savedRecs) {
        this.recommendations = JSON.parse(savedRecs);
      }

      const savedCurrency = localStorage.getItem(STORAGE_KEY_CURRENCY);
      if (savedCurrency) {
        this.currency = savedCurrency;
      }

      const savedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (savedProfile) {
        this.userProfile = { ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) };
      }

      const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) as ThemeMode;
      if (savedTheme && ['dark', 'light', 'system'].includes(savedTheme)) {
        this.themeMode = savedTheme;
      } else {
        this.themeMode = 'dark';
      }
      this.applyTheme();
      this.isLoaded = true;
    } catch (e) {
      console.error('Error loading SubTrack store from localStorage:', e);
      this.subscriptions = INITIAL_SUBSCRIPTIONS;
    }
  }

  private saveToStorage(key: string, data: any) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
      } catch (e) {
        console.error('Failed to save to localStorage', e);
      }
    }
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot() {
    return {
      subscriptions: this.subscriptions,
      categories: this.categories,
      paymentMethods: this.paymentMethods,
      recommendations: this.recommendations,
      themeMode: this.themeMode,
      currency: this.currency,
      userProfile: this.userProfile,
      currencySymbol: CURRENCY_SYMBOLS[this.currency] || '₹',
      isLoaded: this.isLoaded,
      isLiveRatesFetched: this.isLiveRatesFetched,
    };
  }

  public updateProfile(updates: Partial<UserProfile>) {
    this.userProfile = { ...this.userProfile, ...updates };
    this.saveToStorage(STORAGE_KEY_PROFILE, this.userProfile);
    this.notify();
  }

  public setCurrency(newCurrency: string) {
    if (!EXCHANGE_RATES[newCurrency]) return;
    this.currency = newCurrency;
    this.saveToStorage(STORAGE_KEY_CURRENCY, newCurrency);
    this.notify();
  }

  public setThemeMode(mode: ThemeMode) {
    this.themeMode = mode;
    this.saveToStorage(STORAGE_KEY_THEME, mode);
    this.applyTheme();
    this.notify();
  }

  private applyTheme() {
    if (typeof document === 'undefined') return;

    let isDark = true;
    if (this.themeMode === 'dark') {
      isDark = true;
    } else if (this.themeMode === 'light') {
      isDark = false;
    } else if (this.themeMode === 'system') {
      isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }

  public addSubscription(sub: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) {
    const category = this.categories.find(c => c.id === sub.categoryId);
    const pm = this.paymentMethods.find(p => p.id === sub.paymentMethodId);
    const logo = sub.logoUrl || getAutoLogoUrl(sub.name, sub.websiteUrl);

    const newSub: Subscription = {
      ...sub,
      currency: sub.currency || this.currency,
      id: 'sub-' + Date.now() + Math.random().toString(36).substr(2, 4),
      logoUrl: logo,
      categoryName: category?.name || 'General',
      categoryColor: category?.color || '#8EA9DC',
      paymentMethodName: pm ? `${pm.name} •••• ${pm.last4 || '0000'}` : 'Direct Debit',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.subscriptions = [newSub, ...this.subscriptions];
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.mergeDuplicatesInternal();
    this.notify();
    return newSub;
  }

  public importSubscriptionsBatch(subsList: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>[]) {
    subsList.forEach(sub => {
      const category = this.categories.find(c => c.id === sub.categoryId);
      const pm = this.paymentMethods.find(p => p.id === sub.paymentMethodId);
      const logo = sub.logoUrl || getAutoLogoUrl(sub.name, sub.websiteUrl);

      const newSub: Subscription = {
        ...sub,
        currency: sub.currency || this.currency,
        id: 'sub-' + Date.now() + Math.random().toString(36).substr(2, 4),
        logoUrl: logo,
        categoryName: category?.name || 'General',
        categoryColor: category?.color || '#8EA9DC',
        paymentMethodName: pm ? `${pm.name} •••• ${pm.last4 || '0000'}` : 'Direct Debit',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      this.subscriptions.push(newSub);
    });
    this.mergeDuplicatesInternal();
    this.notify();
  }

  private mergeDuplicatesInternal(): number {
    const groups: Record<string, Subscription[]> = {};
    
    this.subscriptions.forEach(sub => {
      const key = sub.name.trim().toLowerCase();
      if (!groups[key]) groups[key] = [];
      groups[key].push(sub);
    });

    let mergedCount = 0;
    const mergedSubscriptions: Subscription[] = [];

    Object.values(groups).forEach(group => {
      if (group.length === 1) {
        mergedSubscriptions.push(group[0]);
      } else {
        mergedCount += (group.length - 1);
        const primary = group[0];
        
        const latestDate = group.reduce((maxDate, s) => {
          const d = new Date(s.nextPaymentDate).getTime();
          return d > new Date(maxDate).getTime() ? s.nextPaymentDate : maxDate;
        }, primary.nextPaymentDate);

        const primaryAmount = Math.max(...group.map(s => s.amount));

        const consolidated: Subscription = {
          ...primary,
          amount: primaryAmount,
          nextPaymentDate: latestDate,
          notes: `${primary.notes || ''} (Merged ${group.length} duplicate entries into 1 tier)`.trim(),
          updatedAt: new Date().toISOString(),
        };

        mergedSubscriptions.push(consolidated);
      }
    });

    this.subscriptions = mergedSubscriptions;
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    return mergedCount;
  }

  public mergeDuplicateSubscriptions(): number {
    const count = this.mergeDuplicatesInternal();
    this.notify();
    return count;
  }

  public updateSubscription(id: string, updates: Partial<Subscription>) {
    this.subscriptions = this.subscriptions.map((sub) => {
      if (sub.id === id) {
        const updatedCategory = updates.categoryId ? this.categories.find(c => c.id === updates.categoryId) : undefined;
        const updatedPm = updates.paymentMethodId ? this.paymentMethods.find(p => p.id === updates.paymentMethodId) : undefined;
        
        return {
          ...sub,
          ...updates,
          categoryName: updatedCategory ? updatedCategory.name : sub.categoryName,
          categoryColor: updatedCategory ? updatedCategory.color : sub.categoryColor,
          paymentMethodName: updatedPm ? `${updatedPm.name} •••• ${updatedPm.last4 || '0000'}` : sub.paymentMethodName,
          updatedAt: new Date().toISOString(),
        };
      }
      return sub;
    });
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.notify();
  }

  public deleteSubscription(id: string) {
    this.subscriptions = this.subscriptions.filter(s => s.id !== id);
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.notify();
  }

  public duplicateSubscription(id: string) {
    const target = this.subscriptions.find(s => s.id === id);
    if (!target) return;

    const dup: Subscription = {
      ...target,
      id: 'sub-' + Date.now(),
      name: `${target.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.subscriptions = [dup, ...this.subscriptions];
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.notify();
  }

  public togglePauseStatus(id: string) {
    this.subscriptions = this.subscriptions.map((sub) => {
      if (sub.id === id) {
        const newStatus = sub.status === 'PAUSED' ? 'ACTIVE' : 'PAUSED';
        return { ...sub, status: newStatus, updatedAt: new Date().toISOString() };
      }
      return sub;
    });
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.notify();
  }

  public archiveSubscription(id: string) {
    this.subscriptions = this.subscriptions.map((sub) => {
      if (sub.id === id) {
        return { ...sub, status: 'ARCHIVED', updatedAt: new Date().toISOString() };
      }
      return sub;
    });
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.notify();
  }

  public applyRecommendation(recId: string) {
    this.recommendations = this.recommendations.map(r => r.id === recId ? { ...r, status: 'APPLIED' as const } : r);
    this.saveToStorage(STORAGE_KEY_RECS, this.recommendations);
    this.notify();
  }

  public dismissRecommendation(recId: string) {
    this.recommendations = this.recommendations.map(r => r.id === recId ? { ...r, status: 'DISMISSED' as const } : r);
    this.saveToStorage(STORAGE_KEY_RECS, this.recommendations);
    this.notify();
  }

  public exportDataBackup(): string {
    const backupObj = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      currency: this.currency,
      userProfile: this.userProfile,
      subscriptions: this.subscriptions,
      categories: this.categories,
      recommendations: this.recommendations,
    };
    return JSON.stringify(backupObj, null, 2);
  }

  public importDataBackup(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data && Array.isArray(data.subscriptions)) {
        this.subscriptions = data.subscriptions;
        if (data.currency) this.currency = data.currency;
        if (data.userProfile) this.userProfile = { ...DEFAULT_PROFILE, ...data.userProfile };
        this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
        this.saveToStorage(STORAGE_KEY_CURRENCY, this.currency);
        this.saveToStorage(STORAGE_KEY_PROFILE, this.userProfile);
        this.mergeDuplicatesInternal();
        this.notify();
        return true;
      }
    } catch (e) {
      console.error('Failed to import backup JSON', e);
    }
    return false;
  }

  public resetToDefaults() {
    this.subscriptions = INITIAL_SUBSCRIPTIONS;
    this.recommendations = INITIAL_AI_RECOMMENDATIONS;
    this.currency = 'INR';
    this.userProfile = DEFAULT_PROFILE;
    this.saveToStorage(STORAGE_KEY_SUBS, this.subscriptions);
    this.saveToStorage(STORAGE_KEY_RECS, this.recommendations);
    this.saveToStorage(STORAGE_KEY_CURRENCY, this.currency);
    this.saveToStorage(STORAGE_KEY_PROFILE, this.userProfile);
    this.mergeDuplicatesInternal();
    this.notify();
  }

  public getStats() {
    const activeSubs = this.subscriptions.filter(s => s.status === 'ACTIVE');
    const targetCurrency = this.currency;

    let totalMonthlySpend = 0;
    activeSubs.forEach(s => {
      const convertedAmt = convertCurrency(s.amount, s.currency || 'INR', targetCurrency);
      if (s.billingCycle === 'MONTHLY') totalMonthlySpend += convertedAmt;
      else if (s.billingCycle === 'YEARLY') totalMonthlySpend += convertedAmt / 12;
      else if (s.billingCycle === 'WEEKLY') totalMonthlySpend += convertedAmt * 4.33;
      else if (s.billingCycle === 'QUARTERLY') totalMonthlySpend += convertedAmt / 3;
    });

    const totalYearlySpend = totalMonthlySpend * 12;
    const trialsEndingCount = this.subscriptions.filter(s => s.trialEndDate && new Date(s.trialEndDate) > new Date()).length;
    
    // Category Breakdown
    const catMap: Record<string, { amount: number; color: string }> = {};
    activeSubs.forEach(s => {
      const catName = s.categoryName || 'General';
      const convertedAmt = convertCurrency(s.amount, s.currency || 'INR', targetCurrency);
      const monthlyVal = s.billingCycle === 'MONTHLY' ? convertedAmt : (s.billingCycle === 'YEARLY' ? convertedAmt / 12 : convertedAmt);
      if (!catMap[catName]) {
        catMap[catName] = { amount: 0, color: s.categoryColor || '#8EA9DC' };
      }
      catMap[catName].amount += monthlyVal;
    });

    const categoryBreakdown = Object.entries(catMap).map(([name, data]) => ({
      name,
      amount: Math.round(data.amount * 100) / 100,
      color: data.color,
    }));

    const pendingRecs = this.recommendations.filter(r => r.status === 'PENDING');
    const healthScore = Math.max(20, Math.min(100, 100 - (pendingRecs.length * 8) - (trialsEndingCount * 5)));

    const potentialSavingsInINR = pendingRecs.reduce((acc, r) => acc + r.potentialSavings, 0);
    const potentialSavingsConverted = convertCurrency(potentialSavingsInINR, 'INR', targetCurrency);

    const rawIncome = this.userProfile.monthlyIncome || 165000;
    const monthlyIncome = Math.round(convertCurrency(rawIncome, 'INR', targetCurrency));
    const netSavings = Math.max(0, monthlyIncome - totalMonthlySpend);
    const spendingRatio = monthlyIncome > 0 ? Math.min(100, Math.round((totalMonthlySpend / monthlyIncome) * 100)) : 0;
    const incomeRetentionRate = Math.max(0, 100 - spendingRatio);

    return {
      totalMonthlySpend: Math.round(totalMonthlySpend * 100) / 100,
      totalYearlySpend: Math.round(totalYearlySpend * 100) / 100,
      activeCount: activeSubs.length,
      trialsEndingCount,
      healthScore,
      monthlySavingsPotential: Math.round((potentialSavingsConverted / 12) * 100) / 100,
      monthlyIncome,
      netSavings: Math.round(netSavings * 100) / 100,
      incomeRetentionRate,
      spendingRatio,
      categoryBreakdown,
      upcomingRenewals: [...this.subscriptions].sort((a, b) => new Date(a.nextPaymentDate).getTime() - new Date(b.nextPaymentDate).getTime()).slice(0, 5),
    };
  }

  public setMonthlyIncome(amount: number) {
    this.userProfile.monthlyIncome = amount;
    this.saveToStorage(STORAGE_KEY_PROFILE, this.userProfile);
    this.notify();
  }

  public updateIncomeSources(sources: { id: string; name: string; amount: number; type: 'SALARY' | 'FREELANCE' | 'INVESTMENT' | 'OTHER' }[]) {
    this.userProfile.incomeSources = sources;
    const total = sources.reduce((acc, s) => acc + s.amount, 0);
    this.userProfile.monthlyIncome = total;
    this.saveToStorage(STORAGE_KEY_PROFILE, this.userProfile);
    this.notify();
  }
}

export const store = new SubscriptionStore();

export function useSubTrackStore() {
  const [snapshot, setSnapshot] = useState(() => store.getSnapshot());

  useEffect(() => {
    return store.subscribe(() => {
      setSnapshot(store.getSnapshot());
    });
  }, []);

  return {
    ...snapshot,
    stats: store.getStats(),
    updateProfile: (updates: Partial<UserProfile>) => store.updateProfile(updates),
    setMonthlyIncome: (amt: number) => store.setMonthlyIncome(amt),
    updateIncomeSources: (sources: any[]) => store.updateIncomeSources(sources),
    setCurrency: (c: string) => store.setCurrency(c),
    formatAmount: (amount: number, fromCurrency: string = 'INR') => {
      const converted = convertCurrency(amount, fromCurrency, snapshot.currency);
      return formatCurrencyValue(converted, snapshot.currency);
    },
    addSubscription: (s: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) => store.addSubscription(s),
    importSubscriptionsBatch: (list: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>[]) => store.importSubscriptionsBatch(list),
    mergeDuplicateSubscriptions: () => store.mergeDuplicateSubscriptions(),
    updateSubscription: (id: string, updates: Partial<Subscription>) => store.updateSubscription(id, updates),
    deleteSubscription: (id: string) => store.deleteSubscription(id),
    duplicateSubscription: (id: string) => store.duplicateSubscription(id),
    togglePauseStatus: (id: string) => store.togglePauseStatus(id),
    archiveSubscription: (id: string) => store.archiveSubscription(id),
    applyRecommendation: (id: string) => store.applyRecommendation(id),
    dismissRecommendation: (id: string) => store.dismissRecommendation(id),
    exportDataBackup: () => store.exportDataBackup(),
    importDataBackup: (json: string) => store.importDataBackup(json),
    resetToDefaults: () => store.resetToDefaults(),
    setThemeMode: (mode: ThemeMode) => store.setThemeMode(mode),
  };
}
