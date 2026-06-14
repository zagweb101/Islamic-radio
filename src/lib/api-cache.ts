// ====================================
// سَكِينَة | SAKINA Radio
// تخزين مؤقت للـ API
// ====================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

const apiCache = new Map<string, CacheEntry<unknown>>();

/**
 * جلب بيانات مع تخزين مؤقت
 */
export function getCached<T>(key: string): T | null {
  const entry = apiCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > entry.ttl) {
    apiCache.delete(key);
    return null;
  }
  return entry.data as T;
}

/**
 * حفظ بيانات في التخزين المؤقت
 */
export function setCache<T>(key: string, data: T, ttlMs: number): void {
  apiCache.set(key, { data, timestamp: Date.now(), ttl: ttlMs });
}

/**
 * جلب بيانات مع fallback: cache → fetch → stale cache
 */
export async function fetchWithCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs: number
): Promise<T> {
  // 1. تحقق من الكاش
  const cached = getCached<T>(key);
  if (cached !== null) return cached;

  try {
    // 2. جلب بيانات جديدة
    const data = await fetcher();
    setCache(key, data, ttlMs);
    return data;
  } catch {
    // 3. fallback: بيانات قديمة منتهية الصلاحية أفضل من لا شيء
    const staleEntry = apiCache.get(key);
    if (staleEntry) return staleEntry.data as T;
    throw new Error('فشل جلب البيانات ولا يوجد تخزين مؤقت');
  }
}

/**
 * مسح الكاش
 */
export function clearCache(pattern?: string): void {
  if (!pattern) {
    apiCache.clear();
    return;
  }
  for (const key of apiCache.keys()) {
    if (key.includes(pattern)) {
      apiCache.delete(key);
    }
  }
}
