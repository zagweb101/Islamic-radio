'use client';

import { Heart, Radio } from 'lucide-react';

export default function FavoritesPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <Heart className="w-5 h-5 text-sakina-emerald-glow" />
          <h1 className="text-lg font-heading font-bold">المفضلة</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-sakina-surface flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-heading font-bold mb-2">لا توجد محطات مفضلة</h2>
          <p className="text-muted-foreground text-sm">
            أضف محطاتك المفضلة بالضغط على أيقونة القلب
          </p>
        </div>
      </div>
    </div>
  );
}
