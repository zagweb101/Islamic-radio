import { NextResponse } from 'next/server';
import { isServerHealthy, getServerList } from '@/lib/radio-browser';

export async function GET() {
  try {
    const servers = await getServerList();
    const healthChecks = await Promise.allSettled(
      servers.slice(0, 3).map(async (server) => ({
        url: server,
        healthy: await isServerHealthy(server),
      }))
    );

    const results = healthChecks
      .filter((r) => r.status === 'fulfilled')
      .map((r) => (r as PromiseFulfilledResult<{ url: string; healthy: boolean }>).value);

    return NextResponse.json({
      success: true,
      data: {
        servers: results,
        totalServers: servers.length,
        healthyServers: results.filter((r) => r.healthy).length,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'فشل فحص الخوادم' },
      { status: 500 }
    );
  }
}
