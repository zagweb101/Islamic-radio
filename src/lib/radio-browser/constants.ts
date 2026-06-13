// ====================================
// سَكِينَة | SAKINA Radio
// ثوابت Radio Browser
// ====================================

import { APP_USER_AGENT, API_CONFIG } from '@/lib/constants';

export const RB_CONFIG = {
  userAgent: APP_USER_AGENT,
  timeout: API_CONFIG.radioBrowserTimeout,
  maxRetries: 2,
  poolCacheMs: API_CONFIG.serverPoolCacheMs,
  defaultLimit: 20,
  maxLimit: 200,
  wellKnownServers: [
    'https://de1.api.radio-browser.info',
    'https://nl1.api.radio-browser.info',
    'https://at1.api.radio-browser.info',
  ],
} as const;

// نقاط نهاية API
export const RB_ENDPOINTS = {
  servers: '/json/servers',
  stations: '/json/stations',
  stationsBySearch: '/json/stations/byname/{name}',
  stationsByCountry: '/json/stations/bycountrycodeexact/{code}',
  stationsByTag: '/json/stations/bytag/{tag}',
  stationByUuid: '/json/stations/byuuid/{uuid}',
  stationClick: '/json/url/{uuid}',
  stationClickCount: '/json/stations/byuuid/{uuid}',
  advancedSearch: '/json/stations/search',
  topClick: '/json/stations/topclick/{limit}',
  topVote: '/json/stations/topvote/{limit}',
  tags: '/json/tags',
  countries: '/json/countries',
  languages: '/json/languages',
  codecs: '/json/codecs',
} as const;
