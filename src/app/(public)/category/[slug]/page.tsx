import { advancedSearch, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';
import { DEFAULT_CATEGORIES, COUNTRY_CATEGORIES, RECITER_CATEGORIES, CATEGORY_SEARCH_QUERIES, CATEGORY_SEARCH_TAGS } from '@/lib/constants';
import { CategoryPageClient } from './client';
import type { Station } from '@/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  // البحث عن اسم التصنيف من تصنيفات المحتوى أو البلدان أو القراء
  const contentCategory = DEFAULT_CATEGORIES.find((c) => c.slug === slug);
  const countryCategory = COUNTRY_CATEGORIES.find((c) => c.slug === slug);
  const reciterCategory = RECITER_CATEGORIES.find((c) => c.slug === slug);
  const categoryName = contentCategory?.nameAr ?? countryCategory?.nameAr ?? reciterCategory?.nameAr ?? slug;
  const categoryEmoji = contentCategory?.emoji ?? countryCategory?.emoji ?? reciterCategory?.emoji ?? '📻';

  let stations: Station[] = [];

  // استخدام استعلامات البحث المتعددة إن وُجدت
  const queries = CATEGORY_SEARCH_QUERIES[slug];

  if (queries && queries.length > 0) {
    // بحث متعدد مع دمج النتائج
    const results = await Promise.allSettled(
      queries.map((params) => advancedSearch(params))
    );

    const seen = new Set<string>();
    for (const result of results) {
      if (result.status !== 'fulfilled') continue;
      const filtered = filterIslamicStations(normalizeStations(result.value));
      for (const station of filtered) {
        if (!seen.has(station.uuid)) {
          seen.add(station.uuid);
          stations.push(station);
        }
      }
    }

    // ترتيب حسب الدرجة الإسلامية
    stations.sort((a, b) => b.islamicScore - a.islamicScore);
  } else {
    // بحث بسيط بالوسم (للتوافق مع التصنيفات غير المعرّفة)
    const searchTag = CATEGORY_SEARCH_TAGS[slug] ?? 'islamic';
    try {
      const raw = await advancedSearch({
        tag: searchTag,
        hidebroken: true,
        limit: 30,
        order: 'clickcount',
        reverse: true,
      });
      stations = filterIslamicStations(normalizeStations(raw));
    } catch {
      // ستعود مصفوفة فارغة
    }
  }

  return (
    <CategoryPageClient
      categoryName={categoryName}
      categoryEmoji={categoryEmoji}
      initialStations={stations}
    />
  );
}
