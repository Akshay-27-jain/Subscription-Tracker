'use client';

// 100% Free Browser Desktop Notifications (Zero Cost API)
export function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return Promise.resolve(false);
  }

  if (Notification.permission === 'granted') {
    return Promise.resolve(true);
  }

  return Notification.requestPermission().then((permission) => {
    return permission === 'granted';
  });
}

export function sendDesktopNotification(title: string, body: string, icon?: string) {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return;
  }

  if (Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: icon || '/favicon.ico',
        badge: '/favicon.ico',
      });
    } catch (e) {
      console.warn('Browser Notification failed:', e);
    }
  }
}
