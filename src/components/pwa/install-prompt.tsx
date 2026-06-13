'use client';

import { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import type { BeforeInstallPromptEvent } from '@/types';

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // لا تعرض فورًا، انتظر قليلًا
      const dismissed = localStorage.getItem('sakina-install-dismissed');
      if (!dismissed) {
        setTimeout(() => setShowPrompt(true), 10000);
      }
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDeferredPrompt(null);
    localStorage.setItem('sakina-install-dismissed', 'true');
  };

  if (!showPrompt || !deferredPrompt) return null;

  return (
    <div className="fixed bottom-20 left-2 right-2 z-50 glass rounded-xl p-4 shadow-xl">
      <button
        onClick={handleDismiss}
        className="absolute top-2 left-2 w-8 h-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
        aria-label="إغلاق"
      >
        <X className="w-4 h-4" />
      </button>
      <div className="flex items-center gap-3 pr-6">
        <div className="w-10 h-10 rounded-xl bg-sakina-emerald flex items-center justify-center flex-shrink-0">
          <Download className="w-5 h-5 text-sakina-bg" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">ثبّت سكينة على جهازك</p>
          <p className="text-xs text-muted-foreground">وصول سريع وتجربة أفضل</p>
        </div>
        <button
          onClick={handleInstall}
          className="px-4 py-2 bg-sakina-emerald text-sakina-bg text-sm font-medium rounded-lg hover:bg-sakina-emerald-glow transition-colors touch-manipulation"
        >
          تثبيت
        </button>
      </div>
    </div>
  );
}
