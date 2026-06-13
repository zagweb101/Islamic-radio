import { NextResponse } from 'next/server';
import { getStationByUuid, clickStation, normalizeStation } from '@/lib/radio-browser';
import { calculateIslamicScore } from '@/lib/radio-browser/station-filter';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ uuid: string }> }
) {
  const { uuid } = await params;

  if (!uuid || uuid.length < 10) {
    return NextResponse.json(
      { success: false, error: 'معرف المحطة غير صالح' },
      { status: 400 }
    );
  }

  try {
    const rawStation = await getStationByUuid(uuid);
    if (!rawStation) {
      return NextResponse.json(
        { success: false, error: 'المحطة غير موجودة' },
        { status: 404 }
      );
    }

    const station = normalizeStation(rawStation);
    station.islamicScore = calculateIslamicScore(station);

    return NextResponse.json({
      success: true,
      data: station,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل تحميل بيانات المحطة' },
      { status: 500 }
    );
  }
}
