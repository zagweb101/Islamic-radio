'use client';

import { Compass, Radio } from 'lucide-react';

export default function DiscoverPage() {
  const categories = [
    { name: 'القرآن الكريم', slug: 'quran', icon: '📖', count: 0 },
    { name: 'إذاعات الحرمين', slug: 'haramain', icon: '🕋', count: 0 },
    { name: 'تلاوات', slug: 'recitations', icon: '🎙️', count: 0 },
    { name: 'أذكار وأدعية', slug: 'adhkar', icon: '🤲', count: 0 },
    { name: 'دروس ومحاضرات', slug: 'lectures', icon: '📚', count: 0 },
    { name: 'الأسرة والطفل', slug: 'family', icon: '👨‍👩‍👧', count: 0 },
    { name: 'أناشيد هادفة', slug: 'nasheed', icon: '🎵', count: 0 },
    { name: 'إذاعات السعودية', slug: 'saudi', icon: '🇸🇦', count: 0 },
    { name: 'إذاعات مصر', slug: 'egypt', icon: '🇪🇬', count: 0 },
    { name: 'إذاعات الخليج', slug: 'gulf', icon: '🌊', count: 0 },
    { name: 'إذاعات المغرب العربي', slug: 'maghreb', icon: '🌍', count: 0 },
    { name: 'إذاعات العالم الإسلامي', slug: 'world', icon: '🌏', count: 0 },
  ];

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
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center gap-2 p-5 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-all touch-manipulation"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-sm font-medium text-foreground text-center">
                {cat.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
