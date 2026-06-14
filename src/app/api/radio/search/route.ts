import { NextRequest, NextResponse } from 'next/server';
import { searchByName, normalizeStations, filterIslamicStations, softFilterIslamicStations } from '@/lib/radio-browser';
import { sanitizeSearchQuery } from '@/lib/utils';
import { fetchWithCache } from '@/lib/api-cache';

const CACHE_TTL = 60_000; // دقيقة

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = sanitizeSearchQuery(searchParams.get('q') || '');
  const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

  if (!query || query.length < 2) {
    return NextResponse.json(
      { success: false, error: 'يجب أن يكون البحث حرفين على الأقل' },
      { status: 400 }
    );
  }

  try {
    const stations = await fetchWithCache(
      `search:${query}:${limit}`,
      async () => {
        const rawStations = await searchByName(query, limit);
        let filtered = filterIslamicStations(normalizeStations(rawStations));

        // fallback: لو النتائج قليلة، استخدم فلترة متساهلة
        if (filtered.length < 3) {
          filtered = softFilterIslamicStations(normalizeStations(rawStations));
        }

        return filtered;
      },
      CACHE_TTL
    );

    return NextResponse.json(
      { success: true, data: stations, total: stations.length },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل البحث' },
      { status: 500 }
    );
  }
}
