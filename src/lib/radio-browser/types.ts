// ====================================
// سَكِينَة | SAKINA Radio
// أنواع Radio Browser
// ====================================

// معلمات البحث المتقدم
export interface StationSearchParams {
  name?: string;
  nameExact?: boolean;
  country?: string;
  countrycode?: string;
  language?: string;
  tag?: string;
  tagList?: string[];
  codec?: string;
  bitrateMin?: number;
  bitrateMax?: number;
  hidebroken?: boolean;
  isHttps?: boolean;
  order?: SearchOrder;
  reverse?: boolean;
  offset?: number;
  limit?: number;
}

export type SearchOrder =
  | 'name'
  | 'votes'
  | 'codec'
  | 'bitrate'
  | 'lastcheckok'
  | 'lastchecktime'
  | 'clickcount'
  | 'clicktrend'
  | 'random';

// استجابة الخادم
export interface ServerListResponse {
  name: string;
  ip: string;
  url: string;
  status: string;
}

// معلمات الطلب
export interface RequestOptions {
  timeout?: number;
  retries?: number;
  signal?: AbortSignal;
}
