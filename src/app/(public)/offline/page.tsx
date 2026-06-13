import { WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-20 h-20 rounded-2xl bg-sakina-surface flex items-center justify-center mx-auto mb-6">
          <WifiOff className="w-10 h-10 text-sakina-gold" />
        </div>
        <h1 className="text-2xl font-heading font-bold mb-3">لا يوجد اتصال بالإنترنت</h1>
        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
          لا يمكنك تشغيل البث بدون اتصال بالإنترنت. يمكنك تصفح محطاتك المفضلة المحفوظة.
        </p>
        <a
          href="/"
          className="inline-flex px-6 py-3 rounded-xl bg-sakina-emerald text-sakina-bg font-medium hover:bg-sakina-emerald-glow transition-colors touch-manipulation"
        >
          العودة للرئيسية
        </a>
      </div>
    </div>
  );
}
