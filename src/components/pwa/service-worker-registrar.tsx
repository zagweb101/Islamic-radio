'use client';

import { useEffect } from 'react';

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    navigator.serviceWorker
      .register('/sw.js')
      .then(() => {
        // Service Worker تم تسجيله بنجاح
      })
      .catch(() => {
        // فشل تسجيل Service Worker - سيتم إعادة المحاولة عند التحديث
      });
  }, []);

  return null;
}
