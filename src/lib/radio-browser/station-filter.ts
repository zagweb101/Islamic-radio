// ====================================
// سَكِينَة | SAKINA Radio
// فلترة المحطات الإسلامية
// ====================================

import type { Station } from '@/types';
import { ISLAMIC_KEYWORDS } from '@/lib/constants';

/**
 * فلترة المحطات لإظهار المحطات الإسلامية فقط
 */
export function filterIslamicStations(stations: Station[]): Station[] {
  return stations
    .map((station) => ({
      ...station,
      islamicScore: calculateIslamicScore(station),
    }))
    .filter((station) => station.islamicScore > 0)
    .sort((a, b) => b.islamicScore - a.islamicScore);
}

/**
 * حساب درجة التصنيف الإسلامي للمحطة
 */
export function calculateIslamicScore(station: Station): number {
  let score = 0;
  const name = station.name.toLowerCase();
  const allText = [
    station.name,
    station.country,
    station.language,
    ...station.tags,
  ]
    .join(' ')
    .toLowerCase();

  // كلمات إيجابية
  for (const keyword of ISLAMIC_KEYWORDS.positive) {
    const lowerKeyword = keyword.toLowerCase();
    if (name.includes(lowerKeyword)) {
      score += 10; // وجود الكلمة في الاسم يعطي وزنًا أكبر
    }
    if (allText.includes(lowerKeyword)) {
      score += 3;
    }
  }

  // كلمات محظورة
  for (const blocked of ISLAMIC_KEYWORDS.blocked) {
    if (allText.includes(blocked.toLowerCase())) {
      score -= 15;
    }
  }

  // مكافآت إضافية
  if (station.bitrate && station.bitrate >= 64) score += 2;
  if (station.lastCheckOk) score += 3;
  if (station.votes > 100) score += 2;

  return Math.max(0, score);
}

/**
 * تصنيف ثقة المحطة الإسلامية
 */
export function getIslamicConfidence(
  score: number
): 'high' | 'medium' | 'low' {
  if (score >= 20) return 'high';
  if (score >= 10) return 'medium';
  return 'low';
}
