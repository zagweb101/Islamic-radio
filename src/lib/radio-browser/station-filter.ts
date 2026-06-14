// ====================================
// سَكِينَة | SAKINA Radio
// فلترة وتصنيف المحطات الإسلامية (موحّد)
// ====================================

import type { Station, RadioBrowserStation, IslamicClassificationResult } from '@/types';
import { ISLAMIC_KEYWORDS } from '@/lib/constants';

/**
 * حساب درجة التصنيف الإسلامي لمحطة داخلية (Station)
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

  for (const keyword of ISLAMIC_KEYWORDS.positive) {
    const lowerKeyword = keyword.toLowerCase();
    if (name.includes(lowerKeyword)) {
      score += 10;
    }
    if (allText.includes(lowerKeyword)) {
      score += 3;
    }
  }

  for (const blocked of ISLAMIC_KEYWORDS.blocked) {
    if (allText.includes(blocked.toLowerCase())) {
      score -= 15;
    }
  }

  if (station.bitrate && station.bitrate >= 64) score += 2;
  if (station.lastCheckOk) score += 3;
  if (station.votes > 100) score += 2;

  return Math.max(0, score);
}

/**
 * فلترة المحطات الداخلية بإستراتيجية طبقية:
 * - أولاً: محطات بدرجة إسلامية عالية (score >= 3)
 * - ثانياً: لو النتائج قليلة، نخفف الشرط
 */
export function filterIslamicStations(stations: Station[], minScore = 3): Station[] {
  const scored = stations
    .map((station) => ({
      ...station,
      islamicScore: calculateIslamicScore(station),
    }))
    .filter((station) => station.islamicScore >= minScore)
    .sort((a, b) => b.islamicScore - a.islamicScore);

  // لو النتائج كافية، أرجعها
  if (scored.length >= 5) return scored;

  // لو النتائج قليلة، خفف الشرط
  const relaxed = stations
    .map((station) => ({
      ...station,
      islamicScore: calculateIslamicScore(station),
    }))
    .filter((station) => station.islamicScore > 0)
    .sort((a, b) => b.islamicScore - a.islamicScore);

  return relaxed;
}

/**
 * فلترة متساهلة: تمرير كل المحطات مع حساب الدرجة فقط
 * تستخدم كـ fallback عند عدم وجود نتائج كافية
 */
export function softFilterIslamicStations(stations: Station[]): Station[] {
  return stations
    .map((station) => ({
      ...station,
      islamicScore: calculateIslamicScore(station),
    }))
    .filter((station) => {
      // استبعد فقط المحطات ذات المحتوى المخالف الصريح
      const allText = [
        station.name,
        station.country,
        station.language,
        ...station.tags,
      ].join(' ').toLowerCase();

      for (const blocked of ISLAMIC_KEYWORDS.blocked) {
        if (allText.includes(blocked.toLowerCase())) return false;
      }
      return true;
    })
    .sort((a, b) => b.islamicScore - a.islamicScore);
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

/**
 * تصنيف محطة Radio Browser خام كإسلامية مع تفاصيل مطابقة الكلمات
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

  for (const blocked of ISLAMIC_KEYWORDS.blocked) {
    if (fields.includes(blocked.toLowerCase())) {
      score -= 15;
      blockedKeywords.push(blocked);
    }
  }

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
 * تصنيف دفعة من محطات Radio Browser الخام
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
