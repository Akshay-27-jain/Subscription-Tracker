'use client';

import { Subscription } from './types/subscription';
import { sendDesktopNotification } from './browser-notifications';

// 100% Free Automated Background Renewal Monitoring Engine (Zero Cost)
export function runBackgroundRenewalCheck(subscriptions: Subscription[]): { alertCount: number; alerts: string[] } {
  if (!subscriptions || subscriptions.length === 0) {
    return { alertCount: 0, alerts: [] };
  }

  const today = new Date();
  const alertMessages: string[] = [];

  subscriptions.forEach((sub) => {
    if (sub.status !== 'ACTIVE') return;

    const paymentDate = new Date(sub.nextPaymentDate);
    const diffTime = paymentDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Alert if renewal is in 3 days or less
    if (diffDays >= 0 && diffDays <= 3) {
      const msg = `${sub.name} renews in ${diffDays === 0 ? 'TODAY' : `${diffDays} day(s)`} (${sub.currency} ${sub.amount})`;
      alertMessages.push(msg);
      sendDesktopNotification(`SubTrack AI Alert: ${sub.name}`, msg);
    }

    // Alert if trial is ending in 3 days or less
    if (sub.trialEndDate) {
      const trialDate = new Date(sub.trialEndDate);
      const trialDiffTime = trialDate.getTime() - today.getTime();
      const trialDiffDays = Math.ceil(trialDiffTime / (1000 * 60 * 60 * 24));

      if (trialDiffDays >= 0 && trialDiffDays <= 3) {
        const trialMsg = `Free trial for ${sub.name} ends in ${trialDiffDays} day(s). Auto-charge: ${sub.currency} ${sub.amount}`;
        alertMessages.push(trialMsg);
        sendDesktopNotification(`Trial Expiring: ${sub.name}`, trialMsg);
      }
    }
  });

  return {
    alertCount: alertMessages.length,
    alerts: alertMessages,
  };
}
