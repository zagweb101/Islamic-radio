import { advancedSearch, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';
import { DEFAULT_CATEGORIES, CATEGORY_SEARCH_TAGS } from '@/lib/constants';
import { CategoryPageClient } from './client';
import type { Station } from '@/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const category = DEFAULT_CATEGORIES.find((c) => c.slug === slug);
  const categoryName = category?.nameAr ?? slug;
  const searchTag = CATEGORY_SEARCH_TAGS[slug] ?? 'islamic';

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
