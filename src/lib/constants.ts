// ====================================
// سَكِينَة | SAKINA Radio
// ثوابت التطبيق
// ====================================

// هوية التطبيق
export const APP_NAME = 'سكينة';
export const APP_NAME_EN = 'SAKINA Radio';
export const APP_TAGLINE = 'صوتٌ يطمئن له القلب';
export const APP_USER_AGENT = 'SakinaRadio/1.0';

// ألوان العلامة التجارية
export const BRAND_COLORS = {
  background: '#06141D',
  surface: '#0B202B',
  surfaceElevated: '#102D39',
  emerald: '#0F766E',
  emeraldGlow: '#2DD4BF',
  gold: '#D6B35A',
  goldLight: '#F0D58C',
  ivory: '#F8F5EA',
  white: '#F7FAF9',
  secondaryText: '#9EB4B4',
  success: '#22C55E',
  error: '#EF4444',
} as const;

// محددات التصميم
export const DESIGN_TOKENS = {
  borderRadius: {
    sm: '0.375rem',
    md: '0.625rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  touchTarget: '44px',
  maxContentWidth: '1280px',
  miniPlayerHeight: '64px',
  bottomNavHeight: '64px',
  headerHeight: '56px',
} as const;

// محددات الصوت
export const AUDIO_CONFIG = {
  retryDelays: [2000, 5000, 10000],
  maxRetries: 3,
  hlsMaxBufferLength: 30,
  hlsMaxMaxBufferLength: 60,
  volumeStep: 0.05,
  defaultVolume: 0.8,
} as const;

// محددات مؤقت النوم
export const SLEEP_TIMER_OPTIONS = [
  { label: '15 دقيقة', minutes: 15 },
  { label: '30 دقيقة', minutes: 30 },
  { label: '45 دقيقة', minutes: 45 },
  { label: '60 دقيقة', minutes: 60 },
  { label: '90 دقيقة', minutes: 90 },
] as const;

// محددات البحث
export const SEARCH_CONFIG = {
  debounceMs: 300,
  minQueryLength: 2,
  maxResults: 50,
  pageSize: 20,
} as const;

// محددات API
export const API_CONFIG = {
  radioBrowserTimeout: 8000,
  serverPoolCacheMs: 300000, // 5 دقائق
  stationCacheMs: 60000, // دقيقة
  homeCacheMs: 120000, // دقيقتان
  rateLimitMax: 100,
  rateLimitWindow: 60000,
} as const;

// كلمات البحث الإسلامية
export const ISLAMIC_KEYWORDS = {
  positive: [
    'القرآن', 'قران', 'قرآن كريم', 'quran', 'koran', 'holy quran',
    'islam', 'islamic', 'إسلام', 'إسلامي',
    'makkah', 'mecca', 'madinah', 'medina', 'الحرمين', 'الحرم',
    'تلاوات', 'recitation', 'reciter', 'تلاوة',
    'أذكار', 'adhkar', 'دعاء', 'dua', 'أدعية',
    'حديث', 'hadith', 'سنة', 'sunna',
    'محاضرات', 'lectures', 'دروس', 'درس',
    'nasheed', 'anasheed', 'أناشيد', 'نشيد',
    'رمضان', 'ramadan', 'أذان', 'adan',
  ] as const,
  blocked: [
    'music', 'pop', 'rock', 'metal', 'rap', 'hip hop',
    'dance', 'club', 'party', 'dj', 'electronic',
    'alcohol', 'beer', 'wine', 'casino', 'gambling',
  ] as const,
} as const;

// التصنيفات الأساسية - المصدر الوحيد للحقيقة
export const DEFAULT_CATEGORIES = [
  { nameAr: 'القرآن الكريم', slug: 'quran', icon: 'BookOpen', emoji: '📖', sortOrder: 1 },
  { nameAr: 'إذاعات الحرمين', slug: 'haramain', icon: 'Landmark', emoji: '🕋', sortOrder: 2 },
  { nameAr: 'تلاوات', slug: 'recitations', icon: 'Mic', emoji: '🎙️', sortOrder: 3 },
  { nameAr: 'أذكار وأدعية', slug: 'adhkar', icon: 'Heart', emoji: '🤲', sortOrder: 4 },
  { nameAr: 'دروس ومحاضرات', slug: 'lectures', icon: 'GraduationCap', emoji: '📚', sortOrder: 5 },
  { nameAr: 'الأسرة والطفل', slug: 'family', icon: 'Users', emoji: '👨‍👩‍👧', sortOrder: 6 },
  { nameAr: 'أناشيد هادفة', slug: 'nasheed', icon: 'Music', emoji: '🎵', sortOrder: 7 },
  { nameAr: 'إذاعات السعودية', slug: 'saudi', icon: 'MapPin', emoji: '🇸🇦', sortOrder: 8 },
  { nameAr: 'إذاعات مصر', slug: 'egypt', icon: 'MapPin', emoji: '🇪🇬', sortOrder: 9 },
  { nameAr: 'إذاعات الخليج', slug: 'gulf', icon: 'MapPin', emoji: '🌊', sortOrder: 10 },
  { nameAr: 'إذاعات المغرب العربي', slug: 'maghreb', icon: 'MapPin', emoji: '🌍', sortOrder: 11 },
  { nameAr: 'إذاعات العالم الإسلامي', slug: 'world', icon: 'Globe', emoji: '🌏', sortOrder: 12 },
] as const;

// وسوم البحث لكل تصنيف
export const CATEGORY_SEARCH_TAGS: Record<string, string> = {
  quran: 'quran',
  haramain: 'makkah',
  recitations: 'recitation',
  adhkar: 'adhkar',
  lectures: 'islamic',
  family: 'islamic',
  nasheed: 'nasheed',
  saudi: 'saudi',
  egypt: 'egypt',
  gulf: 'gulf',
  maghreb: 'morocco',
  world: 'islamic',
} as const;

// حالات المزاج
export const MOOD_CATEGORIES = [
  { nameAr: 'صباحك قرآن', slug: 'quran', emoji: '🌅' },
  { nameAr: 'تلاوة هادئة', slug: 'recitations', emoji: '🌙' },
  { nameAr: 'أذكار وأدعية', slug: 'adhkar', emoji: '🤲' },
  { nameAr: 'دروس ومحاضرات', slug: 'lectures', emoji: '📖' },
  { nameAr: 'الأسرة والطفل', slug: 'family', emoji: '👨‍👩‍👧' },
  { nameAr: 'إذاعات الحرمين', slug: 'haramain', emoji: '🕋' },
] as const;

// رسائل الحالات بالعربية
export const PLAYER_MESSAGES = {
  IDLE: '',
  CONNECTING: 'جارٍ الاتصال بالمحطة…',
  BUFFERING: 'جارٍ تجهيز البث…',
  PLAYING: '',
  PAUSED: '',
  RECONNECTING: 'انقطع الاتصال، نحاول مجددًا…',
  ERROR: 'المحطة غير متاحة حاليًا',
  OFFLINE: 'لا يوجد اتصال بالإنترنت',
  RETRY: 'أعد المحاولة',
  TRY_ANOTHER: 'جرّب محطة أخرى',
  STATION_NOT_FOUND: 'لم يتم العثور على المحطة',
  STREAM_FAILED: 'فشل تشغيل البث',
} as const;
