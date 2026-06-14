// ====================================
// سَكِينَة | SAKINA Radio
// ثوابت التطبيق
// ====================================

import type { StationSearchParams } from '@/lib/radio-browser/types';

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
    // أسماء القراء والمشايخ
    'sheikh', 'shaykh', 'شيخ',
    'husary', 'hussary', 'hosary', 'حصري',
    'minshawi', 'minshawy', 'menshawi', 'منشاوي', 'المنشاوي',
    'tablawi', 'tablawy', 'طبلاوي', 'الطبلاوي',
    'abdulbasit', 'abdul basit', 'عبد الباسط',
    'sudais', 'sodais', 'سديس', 'السديس',
    'shuraim', 'shuraym', 'شريم', 'الشريم',
    'alafasy', 'afasy', 'عفاسي', 'العفاسي',
    'muaiqly', 'muaiqli', 'معيقلي', 'المعيقلي',
    'dosari', 'dossari', 'دوسري', 'الدوسري',
    'ghamdi', 'غامدي', 'الغامدي',
    'kandari', 'كندري', 'الكندري',
    'qatami', 'قطامي', 'القطامي',
    'abkar', 'أبكر',
    'jaleel', 'galil', 'جليل', 'الجليل',
    'albanna', 'albana', 'بنا', 'البنا',
    'ismail', 'إسماعيل',
  ] as const,
  blocked: [
    'music', 'pop', 'rock', 'metal', 'rap', 'hip hop',
    'dance', 'club', 'party', 'dj', 'electronic',
    'alcohol', 'beer', 'wine', 'casino', 'gambling',
  ] as const,
} as const;

// التصنيفات الأساسية - المحتوى
export const DEFAULT_CATEGORIES = [
  { nameAr: 'القرآن الكريم', slug: 'quran', icon: 'BookOpen', emoji: '📖', sortOrder: 1 },
  { nameAr: 'قراء القرآن', slug: 'reciters', icon: 'MicVocal', emoji: '🎤', sortOrder: 2 },
  { nameAr: 'إذاعات الحرمين', slug: 'haramain', icon: 'Landmark', emoji: '🕋', sortOrder: 3 },
  { nameAr: 'تلاوات', slug: 'recitations', icon: 'Mic', emoji: '🎙️', sortOrder: 4 },
  { nameAr: 'أذكار وأدعية', slug: 'adhkar', icon: 'Heart', emoji: '🤲', sortOrder: 5 },
  { nameAr: 'دروس ومحاضرات', slug: 'lectures', icon: 'GraduationCap', emoji: '📚', sortOrder: 6 },
  { nameAr: 'الأسرة والطفل', slug: 'family', icon: 'Users', emoji: '👨‍👩‍👧', sortOrder: 7 },
  { nameAr: 'أناشيد هادفة', slug: 'nasheed', icon: 'Music', emoji: '🎵', sortOrder: 8 },
] as const;

// قراء القرآن المشهورون
export const RECITER_CATEGORIES = [
  { nameAr: 'محمود خليل الحصري', slug: 'husary', emoji: '📖' },
  { nameAr: 'محمد صديق المنشاوي', slug: 'minshawi', emoji: '📖' },
  { nameAr: 'عبد الباسط عبد الصمد', slug: 'abdulbasit', emoji: '📖' },
  { nameAr: 'محمد الطبلاوي', slug: 'tablawi', emoji: '📖' },
  { nameAr: 'محمود علي البنا', slug: 'albanna', emoji: '📖' },
  { nameAr: 'مصطفى إسماعيل', slug: 'ismail', emoji: '📖' },
  { nameAr: 'عبد الرحمن السديس', slug: 'sudais', emoji: '🕋' },
  { nameAr: 'سعود الشريم', slug: 'shuraim', emoji: '🕋' },
  { nameAr: 'ماهر المعيقلي', slug: 'muaiqly', emoji: '🕋' },
  { nameAr: 'ياسر الدوسري', slug: 'dosari', emoji: '🕋' },
  { nameAr: 'مشاري العفاسي', slug: 'alafasy', emoji: '🎤' },
  { nameAr: 'فهد الكندري', slug: 'kandari', emoji: '🎤' },
  { nameAr: 'سعد الغامدي', slug: 'ghamdi', emoji: '🎤' },
  { nameAr: 'ناصر القطامي', slug: 'qatami', emoji: '🎤' },
  { nameAr: 'إدريس أبكر', slug: 'abkar', emoji: '🎤' },
  { nameAr: 'خالد الجليل', slug: 'jaleel', emoji: '🎤' },
] as const;

// تصنيفات البلدان
export const COUNTRY_CATEGORIES = [
  { nameAr: 'السعودية', slug: 'saudi', code: 'SA', emoji: '🇸🇦' },
  { nameAr: 'مصر', slug: 'egypt', code: 'EG', emoji: '🇪🇬' },
  { nameAr: 'الإمارات', slug: 'uae', code: 'AE', emoji: '🇦🇪' },
  { nameAr: 'الكويت', slug: 'kuwait', code: 'KW', emoji: '🇰🇼' },
  { nameAr: 'قطر', slug: 'qatar', code: 'QA', emoji: '🇶🇦' },
  { nameAr: 'البحرين', slug: 'bahrain', code: 'BH', emoji: '🇧🇭' },
  { nameAr: 'عُمان', slug: 'oman', code: 'OM', emoji: '🇴🇲' },
  { nameAr: 'الأردن', slug: 'jordan', code: 'JO', emoji: '🇯🇴' },
  { nameAr: 'فلسطين', slug: 'palestine', code: 'PS', emoji: '🇵🇸' },
  { nameAr: 'العراق', slug: 'iraq', code: 'IQ', emoji: '🇮🇶' },
  { nameAr: 'سوريا', slug: 'syria', code: 'SY', emoji: '🇸🇾' },
  { nameAr: 'لبنان', slug: 'lebanon', code: 'LB', emoji: '🇱🇧' },
  { nameAr: 'المغرب', slug: 'morocco', code: 'MA', emoji: '🇲🇦' },
  { nameAr: 'الجزائر', slug: 'algeria', code: 'DZ', emoji: '🇩🇿' },
  { nameAr: 'تونس', slug: 'tunisia', code: 'TN', emoji: '🇹🇳' },
  { nameAr: 'ليبيا', slug: 'libya', code: 'LY', emoji: '🇱🇾' },
  { nameAr: 'السودان', slug: 'sudan', code: 'SD', emoji: '🇸🇩' },
  { nameAr: 'اليمن', slug: 'yemen', code: 'YE', emoji: '🇾🇪' },
  { nameAr: 'ماليزيا', slug: 'malaysia', code: 'MY', emoji: '🇲🇾' },
  { nameAr: 'إندونيسيا', slug: 'indonesia', code: 'ID', emoji: '🇮🇩' },
  { nameAr: 'تركيا', slug: 'turkey', code: 'TR', emoji: '🇹🇷' },
  { nameAr: 'باكستان', slug: 'pakistan', code: 'PK', emoji: '🇵🇰' },
  { nameAr: 'نيجيريا', slug: 'nigeria', code: 'NG', emoji: '🇳🇬' },
  { nameAr: 'السنغال', slug: 'senegal', code: 'SN', emoji: '🇸🇳' },
] as const;

// استعلامات البحث لكل تصنيف - دعم بحث متعدد لنتائج أفضل

export const CATEGORY_SEARCH_QUERIES: Record<string, StationSearchParams[]> = {
  quran: [
    { tag: 'quran', hidebroken: true, limit: 40, order: 'clickcount', reverse: true },
    { name: 'quran', hidebroken: true, limit: 40, order: 'clickcount', reverse: true },
    { tag: 'قرآن', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
  ],
  // قراء القرآن - البحث بوسم reciter + شيخ
  reciters: [
    { tag: 'quran', name: 'sheikh', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { tag: 'quran', name: 'reciter', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { tag: 'recitation', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'tilawa', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  // قراء القرآن المشهورون - بحث بالاسم
  husary: [
    { name: 'husary', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'husary', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'hussary', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'حصري', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  minshawi: [
    { name: 'minshawi', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'minshawi', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'minshawy', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'منشاوي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  abdulbasit: [
    { name: 'abdulbasit', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'abdul basit', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { tag: 'abdulbasit', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'عبد الباسط', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  tablawi: [
    { name: 'tablawi', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'tablawi', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'tablawy', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'طبلاوي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  albanna: [
    { name: 'albanna', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'albana', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { tag: 'albanna', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'البنا', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  ismail: [
    { name: 'mostafa ismail', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'ismail quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'إسماعيل', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  sudais: [
    { name: 'sudais', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'sudais', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'sodais', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'سديس', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  shuraim: [
    { name: 'shuraim', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'shuraim', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'shuraym', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'شريم', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  muaiqly: [
    { name: 'muaiqly', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'muaiqli', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { tag: 'muaiqly', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'معيقلي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  dosari: [
    { name: 'dosari', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'dosari', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'dossari', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'دوسري', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  alafasy: [
    { name: 'alafasy', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'afasy', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { tag: 'alafasy', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'عفاسي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  kandari: [
    { name: 'kandari', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'kandari', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'كندري', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  ghamdi: [
    { name: 'ghamdi', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'ghamdi', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'غامدي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  qatami: [
    { name: 'qatami', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'qatami', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'قطامي', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  abkar: [
    { name: 'abkar', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'abkar', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'أبكر', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  jaleel: [
    { name: 'jaleel', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'galil', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { tag: 'jaleel', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { name: 'جليل', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  haramain: [
    { tag: 'makkah', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'medina', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'haramain', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { name: 'makkah', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  recitations: [
    { tag: 'recitation', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { name: 'recitation', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { tag: 'tilawa', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  adhkar: [
    { tag: 'adhkar', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { name: 'dua', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'dua', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  lectures: [
    { tag: 'islamic', language: 'arabic', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { name: 'islamic lecture', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  family: [
    { tag: 'islamic', name: 'family', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'islam', name: 'child', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  nasheed: [
    { tag: 'nasheed', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { name: 'anasheed', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { tag: 'islamic nasheed', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  // تصنيفات البلدان - البحث بكود الدولة + وسم إسلامي
  saudi: [
    { countrycode: 'SA', tag: 'islam', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { countrycode: 'SA', tag: 'quran', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { countrycode: 'SA', tag: 'islamic', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  egypt: [
    { countrycode: 'EG', tag: 'islam', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { countrycode: 'EG', tag: 'quran', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { countrycode: 'EG', tag: 'islamic', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  uae: [
    { countrycode: 'AE', tag: 'islam', hidebroken: true, limit: 30, order: 'clickcount', reverse: true },
    { countrycode: 'AE', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  kuwait: [
    { countrycode: 'KW', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'KW', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  qatar: [
    { countrycode: 'QA', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'QA', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  bahrain: [
    { countrycode: 'BH', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  { countrycode: 'BH', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  oman: [
    { countrycode: 'OM', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'OM', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  jordan: [
    { countrycode: 'JO', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'JO', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  palestine: [
    { countrycode: 'PS', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'PS', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  iraq: [
    { countrycode: 'IQ', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'IQ', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  syria: [
    { countrycode: 'SY', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'SY', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  lebanon: [
    { countrycode: 'LB', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'LB', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  morocco: [
    { countrycode: 'MA', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'MA', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  algeria: [
    { countrycode: 'DZ', tag: 'islam', hidebroken: true, limit: 25, order: 'clickcount', reverse: true },
    { countrycode: 'DZ', tag: 'quran', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
  ],
  tunisia: [
    { countrycode: 'TN', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'TN', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  libya: [
    { countrycode: 'LY', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'LY', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  sudan: [
    { countrycode: 'SD', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'SD', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  yemen: [
    { countrycode: 'YE', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'YE', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  malaysia: [
    { countrycode: 'MY', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'MY', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  indonesia: [
    { countrycode: 'ID', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'ID', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  turkey: [
    { countrycode: 'TR', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'TR', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  pakistan: [
    { countrycode: 'PK', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'PK', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  nigeria: [
    { countrycode: 'NG', tag: 'islam', hidebroken: true, limit: 20, order: 'clickcount', reverse: true },
    { countrycode: 'NG', tag: 'quran', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
  ],
  senegal: [
    { countrycode: 'SN', tag: 'islam', hidebroken: true, limit: 15, order: 'clickcount', reverse: true },
    { countrycode: 'SN', tag: 'quran', hidebroken: true, limit: 10, order: 'clickcount', reverse: true },
  ],
};

// وسوم البحث لكل تصنيف (للتوافق مع الكود القديم)
export const CATEGORY_SEARCH_TAGS: Record<string, string> = {
  quran: 'quran',
  reciters: 'quran',
  haramain: 'makkah',
  recitations: 'recitation',
  adhkar: 'adhkar',
  lectures: 'islamic',
  family: 'islamic',
  nasheed: 'nasheed',
  // قراء القرآن
  husary: 'husary',
  minshawi: 'minshawi',
  abdulbasit: 'abdulbasit',
  tablawi: 'tablawi',
  albanna: 'albanna',
  ismail: 'ismail',
  sudais: 'sudais',
  shuraim: 'shuraim',
  muaiqly: 'muaiqly',
  dosari: 'dosari',
  alafasy: 'alafasy',
  kandari: 'kandari',
  ghamdi: 'ghamdi',
  qatami: 'qatami',
  abkar: 'abkar',
  jaleel: 'jaleel',
  // البلدان
  saudi: 'islam',
  egypt: 'islam',
  uae: 'islam',
  kuwait: 'islam',
  qatar: 'islam',
  bahrain: 'islam',
  oman: 'islam',
  jordan: 'islam',
  palestine: 'islam',
  iraq: 'islam',
  syria: 'islam',
  lebanon: 'islam',
  morocco: 'islam',
  algeria: 'islam',
  tunisia: 'islam',
  libya: 'islam',
  sudan: 'islam',
  yemen: 'islam',
  malaysia: 'islam',
  indonesia: 'islam',
  turkey: 'islam',
  pakistan: 'islam',
  nigeria: 'islam',
  senegal: 'islam',
} as const;

// حالات المزاج
export const MOOD_CATEGORIES = [
  { nameAr: 'صباحك قرآن', slug: 'quran', emoji: '🌅' },
  { nameAr: 'إذاعات الحرمين', slug: 'haramain', emoji: '🕋' },
  { nameAr: 'تلاوة هادئة', slug: 'recitations', emoji: '🌙' },
  { nameAr: 'أذكار وأدعية', slug: 'adhkar', emoji: '🤲' },
  { nameAr: 'دروس ومحاضرات', slug: 'lectures', emoji: '📖' },
  { nameAr: 'أناشيد هادفة', slug: 'nasheed', emoji: '🎵' },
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
