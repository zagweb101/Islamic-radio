import { getStationByUuid, normalizeStation, clickStation } from '@/lib/radio-browser';
import { calculateIslamicScore } from '@/lib/radio-browser/station-filter';
import { StationDetailClient } from './client';
import type { Station } from '@/types';

interface Props {
  params: Promise<{ uuid: string }>;
}

export default async function StationDetailPage({ params }: Props) {
  const { uuid } = await params;

  let station: Station | null = null;
  try {
    const raw = await getStationByUuid(uuid);
    if (raw) {
      const normalized = normalizeStation(raw);
      normalized.islamicScore = calculateIslamicScore(normalized);
      station = normalized;

      // تسجيل نقرة التشغيل
      await clickStation(uuid).catch(() => {});
    }
  } catch {
    // ستبقى station = null
  }

  return <StationDetailClient station={station} />;
}
