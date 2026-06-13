// ====================================
// سَكِينَة | SAKINA Radio
// المصنف الإسلامي
// ====================================

import type { RadioBrowserStation, IslamicClassificationResult } from '@/types';
import { ISLAMIC_KEYWORDS } from '@/lib/constants';

/**
 * تصنيف محطة Radio Browser كإسلامية
 */
export function classifyIslamicStation(
  station: RadioBrowserStation
): IslamicClassificationResult {
  let score = 0;
  const matchedKeywords: string[] = [];
  const blockedKeywords: string[] = [];

  const fields = [
    station.name,
    station.tags,
    station.country,
    station.language,
  ].join(' ').toLowerCase();

  const nameLower = station.name.toLowerCase();

  // فحص الكلمات الإيجابية
  for (const keyword of ISLAMIC_KEYWORDS.positive) {
    const lowerKeyword = keyword.toLowerCase();
    if (nameLower.includes(lowerKeyword)) {
      score += 10;
      matchedKeywords.push(keyword);
    } else if (fields.includes(lowerKeyword)) {
      score += 3;
      matchedKeywords.push(keyword);
    }
  }

  // فحص الكلمات المحظورة
  for (const blocked of ISLAMIC_KEYWORDS.blocked) {
    if (fields.includes(blocked.toLowerCase())) {
      score -= 15;
      blockedKeywords.push(blocked);
    }
  }

  // مكافآت الجودة
  if (station.bitrate >= 64) score += 2;
  if (station.lastcheckok === 1) score += 3;
  if (station.votes > 100) score += 2;

  score = Math.max(0, score);

  const isIslamic = score >= 5;
  const confidence = score >= 20 ? 'high' : score >= 10 ? 'medium' : 'low';

  return {
    score,
    matchedKeywords,
    blockedKeywords,
    isIslamic: isIslamic && blockedKeywords.length === 0,
    confidence,
  };
}

/**
 * تصنيف دفعة من المحطات
 */
export function classifyStations(
  stations: RadioBrowserStation[]
): Array<{ station: RadioBrowserStation; classification: IslamicClassificationResult }> {
  return stations
    .map((station) => ({
      station,
      classification: classifyIslamicStation(station),
    }))
    .filter((item) => item.classification.isIslamic)
    .sort((a, b) => b.classification.score - a.classification.score);
}
