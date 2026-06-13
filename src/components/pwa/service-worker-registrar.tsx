'use client';

import { useEffect } from 'react';

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('Service Worker مسجل:', registration.scope);
      })
      .catch((error) => {
        console.log('فشل تسجيل Service Worker:', error);
      });
  }, []);

  return null;
}
