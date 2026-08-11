import { NextResponse } from 'next/server';
import { INITIAL_SUBSCRIPTIONS, INITIAL_AI_RECOMMENDATIONS } from '@/lib/mock-data';

export async function GET() {
  const activeSubs = INITIAL_SUBSCRIPTIONS.filter(s => s.status === 'ACTIVE');
  const totalMonthlySpend = activeSubs.reduce((sum, s) => {
    if (s.billingCycle === 'MONTHLY') return sum + s.amount;
    if (s.billingCycle === 'YEARLY') return sum + (s.amount / 12);
    return sum + s.amount;
  }, 0);

  const monthlyHistory = [
    { month: 'Jan', spend: 420, savings: 45 },
    { month: 'Feb', spend: 460, savings: 60 },
    { month: 'Mar', spend: 510, savings: 80 },
    { month: 'Apr', spend: 480, savings: 90 },
    { month: 'May', spend: 530, savings: 110 },
    { month: 'Jun', spend: 590, savings: 130 },
    { month: 'Jul', spend: Math.round(totalMonthlySpend), savings: 165 },
  ];

  return NextResponse.json({
    success: true,
    totalMonthlySpend: Math.round(totalMonthlySpend * 100) / 100,
    totalYearlySpend: Math.round(totalMonthlySpend * 12 * 100) / 100,
    activeCount: activeSubs.length,
    monthlyHistory,
    recommendationsCount: INITIAL_AI_RECOMMENDATIONS.length,
  });
}
