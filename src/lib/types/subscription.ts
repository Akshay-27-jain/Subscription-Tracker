export type BillingCycle = 'MONTHLY' | 'YEARLY' | 'WEEKLY' | 'QUARTERLY';
export type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'CANCELLED' | 'ARCHIVED';

export interface Subscription {
  id: string;
  name: string;
  description?: string;
  amount: number;
  currency: string;
  billingCycle: BillingCycle;
  startDate: string;
  nextPaymentDate: string;
  trialEndDate?: string;
  status: SubscriptionStatus;
  autoRenew: boolean;
  logoUrl?: string;
  websiteUrl?: string;
  notes?: string;
  tags?: string[];
  categoryId: string;
  categoryName?: string;
  categoryColor?: string;
  paymentMethodId?: string;
  paymentMethodName?: string;
  reminderDays: number[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  budgetLimit?: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAL' | 'BANK' | 'CRYPTO';
  last4?: string;
  provider?: string;
  isDefault?: boolean;
}

export interface AIRecommendation {
  id: string;
  subscriptionId: string;
  subscriptionName: string;
  logoUrl?: string;
  type: 'CANCEL_UNUSED' | 'SWITCH_ANNUAL' | 'CHEAPER_ALT' | 'TRIAL_EXPIRING';
  title: string;
  description: string;
  potentialSavings: number; // yearly savings
  confidenceScore: number; // 0-100
  status: 'PENDING' | 'APPLIED' | 'DISMISSED';
}

export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  type: 'SALARY' | 'FREELANCE' | 'INVESTMENT' | 'OTHER';
}

export interface SubscriptionStats {
  totalMonthlySpend: number;
  totalYearlySpend: number;
  activeCount: number;
  trialsEndingCount: number;
  healthScore: number;
  monthlySavingsPotential: number;
  monthlyIncome: number;
  netSavings: number;
  incomeRetentionRate: number;
  spendingRatio: number;
  categoryBreakdown: { name: string; amount: number; color: string }[];
  upcomingRenewals: Subscription[];
}

export interface FilterOptions {
  search: string;
  category: string;
  status: string;
  billingCycle: string;
  sortBy: 'nextPaymentDate' | 'amount' | 'name';
  sortOrder: 'asc' | 'desc';
}

