'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';

export function UpdatePrompt() {
  const [showUpdate, setShowUpdate] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.ready.then((reg) => {
      setRegistration(reg);

      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;

        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            setShowUpdate(true);
          }
        });
      });
    });
  }, []);

  const handleUpdate = () => {
    if (!registration?.waiting) return;
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    setShowUpdate(false);
    window.location.reload();
  };

  if (!showUpdate) return null;

  return (
    <div className="fixed bottom-20 left-2 right-2 z-50 glass rounded-xl p-4 shadow-xl">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-sakina-emerald flex items-center justify-center flex-shrink-0">
          <RefreshCw className="w-5 h-5 text-sakina-bg" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">تحديث جديد متاح</p>
          <p className="text-xs text-muted-foreground">أعد التحميل للحصول على أحدث نسخة</p>
        </div>
        <button
          onClick={handleUpdate}
          className="px-3 py-1.5 bg-sakina-emerald text-sakina-bg text-sm font-medium rounded-lg hover:bg-sakina-emerald-glow transition-colors"
        >
          تحديث
        </button>
        <button
          onClick={() => setShowUpdate(false)}
          className="w-8 h-8 flex items-center justify-center text-muted-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
