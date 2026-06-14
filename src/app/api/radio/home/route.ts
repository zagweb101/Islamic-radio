import { NextResponse } from 'next/server';
import { advancedSearch, getTopClick, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';

export async function GET() {
  try {
    // بحث متعدد: quran (tag + name) + islamic arabic + الأكثر استماعاً
    const [quranByTag, quranByName, islamicArabic, topStations] = await Promise.allSettled([
      advancedSearch({
        tag: 'quran',
        hidebroken: true,
        limit: 40,
        order: 'clickcount',
        reverse: true,
      }),
      advancedSearch({
        name: 'quran',
        hidebroken: true,
        limit: 40,
        order: 'clickcount',
        reverse: true,
      }),
      advancedSearch({
        tag: 'islamic',
        language: 'arabic',
        hidebroken: true,
        limit: 40,
        order: 'clickcount',
        reverse: true,
      }),
      getTopClick(30),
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
    const allQuranStations = Array.from(quranMap.values())
      .sort((a, b) => b.islamicScore - a.islamicScore);

    // محطات إسلامية عربية
    const islamicArabicStations = islamicArabic.status === 'fulfilled'
      ? filterIslamicStations(normalizeStations(islamicArabic.value))
      : [];

    // إزالة التكرار بين القرآن والإسلامية العربية
    const islamicArabicFiltered = islamicArabicStations.filter(
      (s) => !quranMap.has(s.uuid)
    );

    // الأكثر استماعاً
    const popularStations = topStations.status === 'fulfilled'
      ? filterIslamicStations(normalizeStations(topStations.value))
      : [];

    // المحطة المميزة - أول محطة قرآن عالية الثقة
    const featured = allQuranStations.slice(0, 5);

    // المحطات الشائعة (بدون تكرار مع القرآن)
    const popular = popularStations
      .filter((s) => !quranMap.has(s.uuid))
      .slice(0, 10);

    return NextResponse.json({
      success: true,
      data: {
        featured,
        quran: allQuranStations.slice(0, 20),
        islamicArabic: islamicArabicFiltered.slice(0, 20),
        popular,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل تحميل البيانات' },
      { status: 500 }
    );
  }
}
