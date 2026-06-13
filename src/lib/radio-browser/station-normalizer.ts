// ====================================
// سَكِينَة | SAKINA Radio
// توحيد بيانات المحطات
// ====================================

import type { RadioBrowserStation, Station } from '@/types';

/**
 * تحويل بيانات محطة من Radio Browser إلى تنسيق التطبيق الداخلي
 */
export function normalizeStation(raw: RadioBrowserStation): Station {
  return {
    uuid: raw.stationuuid,
    name: raw.name || 'محطة بدون اسم',
    streamUrl: raw.url || '',
    resolvedUrl: raw.url_resolved || raw.url || '',
    countryCode: raw.countrycode || '',
    country: raw.country || '',
    language: raw.language || '',
    tags: parseTags(raw.tags),
    codec: raw.codec || undefined,
    bitrate: raw.bitrate > 0 ? raw.bitrate : undefined,
    isHls: raw.hls === 1,
    isFeatured: false,
    status: 'PENDING',
    votes: raw.votes || 0,
    clickCount: raw.clickcount || 0,
    lastCheckOk: raw.lastcheckok === 1,
    islamicScore: 0,
    source: 'radio-browser',
    logo: raw.favicon || undefined,
  };
}

/**
 * تحويل قائمة محطات
 */
export function normalizeStations(rawStations: RadioBrowserStation[]): Station[] {
  const seen = new Set<string>();
  const stations: Station[] = [];

  for (const raw of rawStations) {
    if (!raw.stationuuid || seen.has(raw.stationuuid)) continue;
    seen.add(raw.stationuuid);

    const station = normalizeStation(raw);

    // استبعاد المحطات ذات الروابط غير الصالحة
    if (!station.streamUrl && !station.resolvedUrl) continue;

    stations.push(station);
  }

  return stations;
}

/**
 * تحليل وسوم المحطة
 */
function parseTags(tagsStr: string): string[] {
  if (!tagsStr) return [];
  return tagsStr
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);
}

/**
 * الحصول على رابط البث الأفضل للمحطة
 */
export function getBestStreamUrl(station: Station): string {
  if (station.resolvedUrl && isValidStreamUrl(station.resolvedUrl)) {
    return station.resolvedUrl;
  }
  if (isValidStreamUrl(station.streamUrl)) {
    return station.streamUrl;
  }
  return station.streamUrl;
}

/**
 * التحقق من صلاحية رابط البث
 */
function isValidStreamUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * تحديد جودة البث
 */
export function getStreamQuality(bitrate?: number): 'عالية' | 'متوسطة' | 'منخفضة' | 'غير معروفة' {
  if (!bitrate) return 'غير معروفة';
  if (bitrate >= 128) return 'عالية';
  if (bitrate >= 64) return 'متوسطة';
  return 'منخفضة';
}
