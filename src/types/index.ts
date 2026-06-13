// ====================================
// سَكِينَة | SAKINA Radio
// أنواع TypeScript الأساسية
// ====================================

// ====================================
// أنواع Radio Browser API
// ====================================

export interface RadioBrowserStation {
  changeuuid: string;
  stationuuid: string;
  serveruuid: string;
  name: string;
  url: string;
  url_resolved: string;
  homepage: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  state: string;
  language: string;
  languagecodes: string;
  votes: number;
  lastchangetime: string;
  lastchangetime_iso8601: string;
  codec: string;
  bitrate: number;
  hls: number;
  lastcheckok: number;
  lastchecktime: string;
  lastchecktime_iso8601: string;
  clicktimestamp: string;
  clicktimestamp_iso8601: string;
  clickcount: number;
  clicktrend: number;
  ssl_error: number;
  geo_lat: number | null;
  geo_long: number | null;
  has_extended_info: boolean;
}

export interface RadioBrowserServer {
  name: string;
  ip: string;
  url: string;
  status: string;
}

// ====================================
// أنواع المحطات الداخلية
// ====================================

export interface Station {
  uuid: string;
  name: string;
  nameAr?: string;
  description?: string;
  descriptionAr?: string;
  logo?: string;
  customLogo?: string;
  streamUrl: string;
  resolvedUrl?: string;
  countryCode: string;
  country: string;
  language: string;
  tags: string[];
  codec?: string;
  bitrate?: number;
  isHls: boolean;
  isFeatured: boolean;
  categoryId?: string;
  categorySlug?: string;
  categoryNameAr?: string;
  status: StationStatus;
  votes: number;
  clickCount: number;
  lastCheckOk: boolean;
  islamicScore: number;
  source: 'radio-browser' | 'manual';
}

export type StationStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'FEATURED'
  | 'HIDDEN'
  | 'BLOCKED'
  | 'BROKEN';

// ====================================
// أنواع التصنيفات
// ====================================

export interface Category {
  id: string;
  nameAr: string;
  slug: string;
  description?: string;
  icon?: string;
  image?: string;
  sortOrder: number;
  isActive: boolean;
  stationCount?: number;
}

// ====================================
// أنواع المشغل الصوتي
// ====================================

export type PlayerState =
  | 'IDLE'
  | 'CONNECTING'
  | 'BUFFERING'
  | 'PLAYING'
  | 'PAUSED'
  | 'RECONNECTING'
  | 'ERROR'
  | 'OFFLINE';

export interface PlayerStation {
  uuid: string;
  name: string;
  logo?: string;
  countryCode?: string;
  country?: string;
  category?: string;
  streamUrl: string;
  isHls: boolean;
  codec?: string;
  bitrate?: number;
}

export interface SleepTimerState {
  isActive: boolean;
  remainingMinutes: number;
  totalMinutes: number;
  endTime: Date | null;
}

// ====================================
// أنواع البحث
// ====================================

export interface SearchFilters {
  category?: string;
  country?: string;
  language?: string;
  codec?: string;
  bitrateMin?: number;
  approvedOnly?: boolean;
  workingOnly?: boolean;
  sortBy?: SearchSortOption;
}

export type SearchSortOption =
  | 'popular'
  | 'quality'
  | 'votes'
  | 'name'
  | 'featured';

// ====================================
// أنواع المستخدم
// ====================================

export type UserRole = 'USER' | 'EDITOR' | 'ADMIN' | 'SUPER_ADMIN';

export interface UserProfile {
  id: string;
  name?: string;
  email: string;
  role: UserRole;
}

// ====================================
// أنواع المفضلة والسجل
// ====================================

export interface FavoriteItem {
  stationUuid: string;
  addedAt: Date;
  station?: Station;
}

export interface HistoryItem {
  stationUuid: string;
  listenedAt: Date;
  listenDuration: number;
  station?: Station;
}

// ====================================
// أنواع البلاغات
// ====================================

export type ReportReason =
  | 'broken-stream'
  | 'wrong-category'
  | 'inappropriate'
  | 'wrong-info'
  | 'other';

export type ReportStatus = 'OPEN' | 'IN_REVIEW' | 'RESOLVED' | 'DISMISSED';

// ====================================
// أنواع API
// ====================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ====================================
// أنواع PWA
// ====================================

export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// ====================================
// أنواع التصنيف الإسلامي
// ====================================

export interface IslamicClassificationResult {
  score: number;
  matchedKeywords: string[];
  blockedKeywords: string[];
  isIslamic: boolean;
  confidence: 'high' | 'medium' | 'low';
}
