import { NextRequest, NextResponse } from 'next/server';
import { searchByName, normalizeStations, filterIslamicStations } from '@/lib/radio-browser';
import { sanitizeSearchQuery } from '@/lib/utils';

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
    const rawStations = await searchByName(query, limit);
    const stations = filterIslamicStations(normalizeStations(rawStations));

    return NextResponse.json({
      success: true,
      data: stations,
      total: stations.length,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل البحث' },
      { status: 500 }
    );
  }
}
