// ====================================
// سَكِينَة | SAKINA Radio
// Server Pool - تجمع الخوادم
// ====================================

import { RB_CONFIG } from './constants';
import { ServerPoolError } from './errors';

interface CachedServerList {
  servers: string[];
  fetchedAt: number;
}

let cachedServerList: CachedServerList | null = null;

/**
 * جلب قائمة خوادم Radio Browser المتاحة
 */
async function fetchServerList(): Promise<string[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), RB_CONFIG.timeout);

  try {
    // جرب الخوادم المعروفة مسبقًا
    for (const wellKnownServer of RB_CONFIG.wellKnownServers) {
      try {
        const response = await fetch(`${wellKnownServer}/json/servers`, {
          signal: controller.signal,
          headers: { 'User-Agent': RB_CONFIG.userAgent },
        });

        if (response.ok) {
          const servers: Array<{ url: string; status: string }> = await response.json();
          const activeServers = servers
            .filter((s) => s.status === 'ok' || s.status === 'unknown')
            .map((s) => s.url);

          if (activeServers.length > 0) {
            return activeServers;
          }
        }
      } catch {
        continue;
      }
    }

    // إذا فشل جلب القائمة، استخدم القائمة الثابتة
    return [...RB_CONFIG.wellKnownServers];
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * الحصول على قائمة الخوادم مع التخزين المؤقت
 */
export async function getServerList(): Promise<string[]> {
  const now = Date.now();

  if (cachedServerList && (now - cachedServerList.fetchedAt) < RB_CONFIG.poolCacheMs) {
    return cachedServerList.servers;
  }

  const servers = await fetchServerList();
  cachedServerList = { servers, fetchedAt: now };
  return servers;
}

/**
 * اختيار خادم صالح من التجمع
 */
export async function selectServer(): Promise<string> {
  const servers = await getServerList();

  if (servers.length === 0) {
    throw new ServerPoolError('لا توجد خوادم متاحة');
  }

  // اختيار عشوائي من الخوادم المتاحة
  const randomIndex = Math.floor(Math.random() * servers.length);
  return servers[randomIndex];
}

/**
 * التحقق من صلاحية خادم
 */
export async function isServerHealthy(serverUrl: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(`${serverUrl}/json/servers`, {
      signal: controller.signal,
      headers: { 'User-Agent': RB_CONFIG.userAgent },
    });

    clearTimeout(timeout);
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * إعادة تعيين كاش الخوادم
 */
export function resetServerCache(): void {
  cachedServerList = null;
}
