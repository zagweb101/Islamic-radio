'use client';

import { Compass, MapPin, MicVocal } from 'lucide-react';
import { DEFAULT_CATEGORIES, COUNTRY_CATEGORIES, RECITER_CATEGORIES } from '@/lib/constants';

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

        {/* تصنيفات المحتوى */}
        <section className="mb-8">
          <h2 className="text-base font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-sakina-emerald-glow rounded-full" />
            تصنيفات المحتوى
          </h2>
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
        </section>

        {/* قراء القرآن */}
        <section className="mb-8">
          <h2 className="text-base font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <MicVocal className="w-4 h-4 text-sakina-emerald-glow" />
            قراء القرآن
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {RECITER_CATEGORIES.map((reciter) => (
              <a
                key={reciter.slug}
                href={`/category/${reciter.slug}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-sakina-surface border border-border hover:border-sakina-gold/40 transition-all touch-manipulation"
              >
                <span className="text-2xl">{reciter.emoji}</span>
                <span className="text-xs font-medium text-foreground text-center leading-tight">
                  {reciter.nameAr}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* تصفح بالبلد */}
        <section className="mb-8">
          <h2 className="text-base font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-sakina-emerald-glow" />
            تصفح بالبلد
          </h2>
          <div className="flex gap-3 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4 custom-scrollbar">
            {COUNTRY_CATEGORIES.map((country) => (
              <a
                key={country.slug}
                href={`/category/${country.slug}`}
                className="flex flex-col items-center gap-2 min-w-[85px] p-4 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-all touch-manipulation"
              >
                <span className="text-2xl">{country.emoji}</span>
                <span className="text-xs font-medium text-foreground text-center leading-tight">
                  {country.nameAr}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
