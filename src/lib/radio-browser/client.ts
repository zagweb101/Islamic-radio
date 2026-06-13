// ====================================
// سَكِينَة | SAKINA Radio
// عميل Radio Browser API
// ====================================

import type { RadioBrowserStation } from '@/types';
import type { StationSearchParams, RequestOptions } from './types';
import { RadioBrowserError } from './errors';
import { RB_CONFIG, RB_ENDPOINTS } from './constants';
import { selectServer, resetServerCache } from './server-pool';

/**
 * تنفيذ طلب إلى Radio Browser API مع Failover
 */
async function executeRequest<T>(
  path: string,
  options?: RequestOptions
): Promise<T> {
  const timeout = options?.timeout ?? RB_CONFIG.timeout;
  const maxRetries = options?.retries ?? RB_CONFIG.maxRetries;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const serverUrl = await selectServer();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const url = `${serverUrl}${path}`;

      const response = await fetch(url, {
        signal: options?.signal ?? controller.signal,
        headers: {
          'User-Agent': RB_CONFIG.userAgent,
          'Accept': 'application/json',
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new RadioBrowserError(
          `HTTP ${response.status}`,
          response.status,
          serverUrl
        );
      }

      return (await response.json()) as T;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (error instanceof RadioBrowserError && error.statusCode && error.statusCode < 500) {
        throw error;
      }

      // إعادة تعيين كاش الخوادم عند الفشل
      resetServerCache();

      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
  }

  throw new RadioBrowserError(
    lastError?.message ?? 'فشل الاتصال بخوادم Radio Browser',
    undefined,
    undefined,
    lastError?.name === 'AbortError'
  );
}

/**
 * البحث المتقدم عن المحطات
 */
export async function advancedSearch(
  params: StationSearchParams
): Promise<RadioBrowserStation[]> {
  const searchParams = new URLSearchParams();

  if (params.name) searchParams.set('name', params.name);
  if (params.nameExact) searchParams.set('nameExact', 'true');
  if (params.country) searchParams.set('country', params.country);
  if (params.countrycode) searchParams.set('countrycode', params.countrycode);
  if (params.language) searchParams.set('language', params.language);
  if (params.tag) searchParams.set('tag', params.tag);
  if (params.tagList && params.tagList.length > 0) {
    searchParams.set('tagList', params.tagList.join(','));
  }
  if (params.codec) searchParams.set('codec', params.codec);
  if (params.bitrateMin) searchParams.set('bitrateMin', String(params.bitrateMin));
  if (params.bitrateMax) searchParams.set('bitrateMax', String(params.bitrateMax));
  if (params.hidebroken !== undefined) searchParams.set('hidebroken', String(params.hidebroken));
  if (params.isHttps !== undefined) searchParams.set('isHttps', String(params.isHttps));
  if (params.order) searchParams.set('order', params.order);
  if (params.reverse !== undefined) searchParams.set('reverse', String(params.reverse));
  if (params.offset) searchParams.set('offset', String(params.offset));
  if (params.limit) searchParams.set('limit', String(Math.min(params.limit, RB_CONFIG.maxLimit)));

  // إعدادات افتراضية
  if (!searchParams.has('hidebroken')) searchParams.set('hidebroken', 'true');
  if (!searchParams.has('limit')) searchParams.set('limit', String(RB_CONFIG.defaultLimit));

  return executeRequest<RadioBrowserStation[]>(
    `${RB_ENDPOINTS.advancedSearch}?${searchParams.toString()}`
  );
}

/**
 * البحث بالاسم
 */
export async function searchByName(
  name: string,
  limit = 20
): Promise<RadioBrowserStation[]> {
  return advancedSearch({ name, limit, hidebroken: true });
}

/**
 * جلب محطة بمعرفها
 */
export async function getStationByUuid(
  uuid: string
): Promise<RadioBrowserStation | null> {
  try {
    const stations = await executeRequest<RadioBrowserStation[]>(
      RB_ENDPOINTS.stationByUuid.replace('{uuid}', uuid)
    );
    return stations.length > 0 ? stations[0] : null;
  } catch {
    return null;
  }
}

/**
 * تسجيل نقرة تشغيل المحطة
 */
export async function clickStation(
  uuid: string
): Promise<{ url: string; name: string } | null> {
  try {
    return await executeRequest<{ url: string; name: string }>(
      RB_ENDPOINTS.stationClick.replace('{uuid}', uuid)
    );
  } catch {
    return null;
  }
}

/**
 * جلب المحطات الأكثر استماعًا
 */
export async function getTopClick(
  limit = 20
): Promise<RadioBrowserStation[]> {
  return executeRequest<RadioBrowserStation[]>(
    RB_ENDPOINTS.topClick.replace('{limit}', String(limit))
  );
}

/**
 * جلب المحطات الأعلى تصويتًا
 */
export async function getTopVote(
  limit = 20
): Promise<RadioBrowserStation[]> {
  return executeRequest<RadioBrowserStation[]>(
    RB_ENDPOINTS.topVote.replace('{limit}', String(limit))
  );
}

/**
 * جلب المحطات حسب الدولة
 */
export async function getStationsByCountryCode(
  code: string,
  limit = 50
): Promise<RadioBrowserStation[]> {
  return advancedSearch({ countrycode: code, limit, hidebroken: true });
}

/**
 * جلب المحطات حسب الوسم
 */
export async function getStationsByTag(
  tag: string,
  limit = 50
): Promise<RadioBrowserStation[]> {
  return advancedSearch({ tag, limit, hidebroken: true });
}
