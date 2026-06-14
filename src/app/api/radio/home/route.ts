import { NextResponse } from 'next/server';
import { advancedSearch, getTopClick, normalizeStations, filterIslamicStations, softFilterIslamicStations } from '@/lib/radio-browser';
import { fetchWithCache } from '@/lib/api-cache';

// Cache TTL: دقيقتان
const CACHE_TTL = 120_000;

export const revalidate = 120;

export async function GET() {
  try {
    const data = await fetchWithCache('home', fetchHomeData, CACHE_TTL);

    return NextResponse.json(
      { success: true, data },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل تحميل البيانات' },
      { status: 500 }
    );
  }
}

async function fetchHomeData() {
  // بحث واسع: quran + islam + islamic arabic + الأكثر استماعاً
  const [quranByTag, quranByName, islamByTag, islamicArabic, topStations] = await Promise.allSettled([
    advancedSearch({
      tag: 'quran',
      hidebroken: true,
      limit: 50,
      order: 'clickcount',
      reverse: true,
    }),
    advancedSearch({
      name: 'quran',
      hidebroken: true,
      limit: 50,
      order: 'clickcount',
      reverse: true,
    }),
    advancedSearch({
      tag: 'islam',
      hidebroken: true,
      limit: 50,
      order: 'clickcount',
      reverse: true,
    }),
    advancedSearch({
      tag: 'islamic',
      language: 'arabic',
      hidebroken: true,
      limit: 50,
      order: 'clickcount',
      reverse: true,
    }),
    getTopClick(50),
  ]);

  // دمج نتائج القرآن من الوسم والاسم مع إزالة التكرار
  const quranTagStations = quranByTag.status === 'fulfilled'
    ? filterIslamicStations(normalizeStations(quranByTag.value))
    : [];

  const quranNameStations = quranByName.status === 'fulfilled'
    ? filterIslamicStations(normalizeStations(quranByName.value))
    : [];

  const quranMap = new Map<string, typeof quranTagStations[0]>();
  for (const s of quranTagStations) quranMap.set(s.uuid, s);
  for (const s of quranNameStations) {
    if (!quranMap.has(s.uuid)) quranMap.set(s.uuid, s);
  }

  // لو القرآن قليل، أضف من وسم islam
  if (quranMap.size < 10 && islamByTag.status === 'fulfilled') {
    const islamStations = filterIslamicStations(normalizeStations(islamByTag.value));
    for (const s of islamStations) {
      if (!quranMap.has(s.uuid)) quranMap.set(s.uuid, s);
    }
  }

  const allQuranStations = Array.from(quranMap.values())
    .sort((a, b) => b.islamicScore - a.islamicScore);

  // محطات إسلامية عربية
  let islamicArabicStations = islamicArabic.status === 'fulfilled'
    ? filterIslamicStations(normalizeStations(islamicArabic.value))
    : [];

  // fallback: لو النتائج قليلة، استخدم فلترة متساهلة
  if (islamicArabicStations.length < 5 && islamicArabic.status === 'fulfilled') {
    islamicArabicStations = softFilterIslamicStations(normalizeStations(islamicArabic.value));
  }

  // إزالة التكرار بين القرآن والإسلامية العربية
  const islamicArabicFiltered = islamicArabicStations.filter(
    (s) => !quranMap.has(s.uuid)
  );

  // الأكثر استماعاً
  let popularStations = topStations.status === 'fulfilled'
    ? filterIslamicStations(normalizeStations(topStations.value))
    : [];

  // fallback: لو الشائعة قليلة، استخدم فلترة متساهلة
  if (popularStations.length < 5 && topStations.status === 'fulfilled') {
    popularStations = softFilterIslamicStations(normalizeStations(topStations.value));
  }

  // المحطة المميزة - أول محطة قرآن عالية الثقة
  const featured = allQuranStations.slice(0, 5);

  // المحطات الشائعة (بدون تكرار مع القرآن)
  const popular = popularStations
    .filter((s) => !quranMap.has(s.uuid))
    .slice(0, 10);

  return {
    featured,
    quran: allQuranStations.slice(0, 20),
    islamicArabic: islamicArabicFiltered.slice(0, 20),
    popular,
  };
}
