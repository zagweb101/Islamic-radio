import { NextResponse } from 'next/server';
import { advancedSearch, getTopClick, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';

export async function GET() {
  try {
    const [quranStations, topStations] = await Promise.allSettled([
      advancedSearch({
        tag: 'islam',
        hidebroken: true,
        limit: 30,
        order: 'clickcount',
        reverse: true,
      }),
      getTopClick(20),
    ]);

    const islamicStations = quranStations.status === 'fulfilled'
      ? filterIslamicStations(normalizeStations(quranStations.value))
      : [];

    const popularStations = topStations.status === 'fulfilled'
      ? filterIslamicStations(normalizeStations(topStations.value))
      : [];

    const featured = islamicStations.slice(0, 5);
    const popular = popularStations.slice(0, 10);
    const quran = islamicStations.filter((s) =>
      s.tags.some((t) => ['quran', 'قرآن', 'قران'].includes(t.toLowerCase()))
    ).slice(0, 10);

    return NextResponse.json({
      success: true,
      data: {
        featured,
        popular,
        quran,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل تحميل البيانات' },
      { status: 500 }
    );
  }
}
