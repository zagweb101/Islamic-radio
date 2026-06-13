'use client';

import { Compass } from 'lucide-react';
import { DEFAULT_CATEGORIES } from '@/lib/constants';

export default function DiscoverPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <Compass className="w-5 h-5 text-sakina-emerald-glow" />
          <h1 className="text-lg font-heading font-bold">اكتشف</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <p className="text-muted-foreground mb-6">
          استكشف التصنيفات واعثر على محطات تناسب ذوقك
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {DEFAULT_CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center gap-2 p-5 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-all touch-manipulation"
            >
              <span className="text-3xl">{cat.emoji}</span>
              <span className="text-sm font-medium text-foreground text-center">
                {cat.nameAr}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
