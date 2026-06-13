import { advancedSearch, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';
import { CategoryPageClient } from './client';
import type { Station } from '@/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const categoryNames: Record<string, string> = {
    quran: 'القرآن الكريم',
    haramain: 'إذاعات الحرمين',
    recitations: 'تلاوات',
    adhkar: 'أذكار وأدعية',
    lectures: 'دروس ومحاضرات',
    family: 'الأسرة والطفل',
    nasheed: 'أناشيد هادفة',
    saudi: 'إذاعات السعودية',
    egypt: 'إذاعات مصر',
    gulf: 'إذاعات الخليج',
    maghreb: 'إذاعات المغرب العربي',
    world: 'إذاعات العالم الإسلامي',
  };

  const searchTags: Record<string, string> = {
    quran: 'quran',
    haramain: 'makkah',
    recitations: 'recitation',
    adhkar: 'adhkar',
    lectures: 'islamic',
    family: 'islamic',
    nasheed: 'nasheed',
    saudi: 'saudi',
    egypt: 'egypt',
    gulf: 'gulf',
    maghreb: 'morocco',
    world: 'islamic',
  };

  const categoryName = categoryNames[slug] || slug;
  const searchTag = searchTags[slug] || 'islamic';

  let stations: Station[] = [];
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

  return <CategoryPageClient categoryName={categoryName} slug={slug} initialStations={stations} />;
}
