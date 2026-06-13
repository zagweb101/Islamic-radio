'use client';

import { useTheme } from 'next-themes';
import { Settings, Moon, Sun, Volume2, Info, Shield, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';
  const [showAbout, setShowAbout] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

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
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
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
          <button
            onClick={() => setShowAbout(true)}
            className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-sakina-elevated transition-colors touch-manipulation"
          >
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">عن سكينة</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => setShowPrivacy(true)}
            className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-sakina-elevated transition-colors touch-manipulation"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">سياسة الخصوصية</span>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
        </section>

        {/* إصدار التطبيق */}
        <div className="text-center pt-4">
          <p className="text-xs text-muted-foreground">
            {APP_NAME} راديو - الإصدار 1.0.0
          </p>
        </div>
      </div>

      {/* حوار عن سكينة */}
      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowAbout(false)}>
          <div className="bg-sakina-surface rounded-2xl border border-border p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-heading font-bold mb-4">عن {APP_NAME}</h2>
            <p className="text-sm text-muted-foreground mb-3">
              {APP_NAME} - {APP_TAGLINE}
            </p>
            <p className="text-sm text-muted-foreground mb-3">
              تطبيق إذاعات إسلامية مختارة بعناية، يوفر بثًا مباشرًا لإذاعات القرآن الكريم والحرمين الشريفين والتلاوات والأذكار والمحاضرات والأناشيد الهادفة.
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              نستخدم بيانات من مشروع Radio Browser المفتوح المصدر لتوفير قاعدة محطات شاملة ومحدّثة.
            </p>
            <button
              onClick={() => setShowAbout(false)}
              className="w-full py-2 rounded-lg bg-sakina-emerald text-sakina-bg font-medium text-sm touch-manipulation"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* حوار سياسة الخصوصية */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowPrivacy(false)}>
          <div className="bg-sakina-surface rounded-2xl border border-border p-6 max-w-md w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-heading font-bold mb-4">سياسة الخصوصية</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. لا نجمع أي معلومات شخصية دون موافقتك الصريحة.
              </p>
              <p>
                <strong className="text-foreground">البيانات المجمعة:</strong> لا نجمع بيانات تعريفية عنك. يتم تخزين المفضلة وسجل الاستماع محليًا على جهازك فقط.
              </p>
              <p>
                <strong className="text-foreground">البث الصوتي:</strong> يتصل التطبيق بخوادم البث الخارجية مباشرة لتشغيل المحطات. لا نمرر بياناتك عبر خوادمنا.
              </p>
              <p>
                <strong className="text-foreground">ملفات تعريف الارتباط:</strong> لا نستخدم ملفات تعريف الارتباط للتتبع. نستخدم التخزين المحلي فقط لحفظ تفضيلاتك.
              </p>
              <p>
                <strong className="text-foreground">الاتصال:</strong> إذا كان لديك أي استفسار حول الخصوصية، يمكنك التواصل معنا عبر صفحة التطبيق.
              </p>
            </div>
            <button
              onClick={() => setShowPrivacy(false)}
              className="w-full py-2 rounded-lg bg-sakina-emerald text-sakina-bg font-medium text-sm mt-4 touch-manipulation"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
