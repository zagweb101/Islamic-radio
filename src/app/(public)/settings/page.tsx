'use client';

import { Settings, Moon, Sun, Volume2, Bell, Info, Shield, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <Settings className="w-5 h-5 text-sakina-emerald-glow" />
          <h1 className="text-lg font-heading font-bold">الإعدادات</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        {/* المظهر */}
        <section className="rounded-xl bg-sakina-surface border border-border p-4">
          <h2 className="text-sm font-medium text-muted-foreground mb-3">المظهر</h2>
          <button
            onClick={() => setIsDark(!isDark)}
            className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-sakina-elevated transition-colors touch-manipulation"
          >
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5 text-sakina-emerald-glow" /> : <Sun className="w-5 h-5 text-sakina-gold" />}
              <span className="text-sm">{isDark ? 'الوضع الداكن' : 'الوضع الفاتح'}</span>
            </div>
            <div className={`w-10 h-6 rounded-full transition-colors ${isDark ? 'bg-sakina-emerald' : 'bg-sakina-elevated'}`}>
              <div className={`w-4 h-4 rounded-full bg-white mt-1 transition-transform ${isDark ? 'translate-x-1' : 'translate-x-5'}`} />
            </div>
          </button>
        </section>

        {/* المشغل */}
        <section className="rounded-xl bg-sakina-surface border border-border p-4">
          <h2 className="text-sm font-medium text-muted-foreground mb-3">المشغل</h2>
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">مستوى الصوت الافتراضي</span>
            </div>
            <span className="text-sm text-muted-foreground font-mono">80%</span>
          </div>
        </section>

        {/* حول */}
        <section className="rounded-xl bg-sakina-surface border border-border p-4">
          <h2 className="text-sm font-medium text-muted-foreground mb-3">حول سكينة</h2>
          <a href="/about" className="flex items-center justify-between p-3 rounded-lg hover:bg-sakina-elevated transition-colors touch-manipulation">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">عن سكينة</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </a>
          <a href="/privacy" className="flex items-center justify-between p-3 rounded-lg hover:bg-sakina-elevated transition-colors touch-manipulation">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">سياسة الخصوصية</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </a>
        </section>

        {/* إصدار التطبيق */}
        <div className="text-center pt-4">
          <p className="text-xs text-muted-foreground">
            سكينة راديو - الإصدار 1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
