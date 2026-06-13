// ====================================
// سَكِينَة | SAKINA Radio
// أدوات مساعدة عامة
// ====================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * تأخير زمني
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Debounce دالة
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/**
 * تنسيق المدة الزمنية بالعربية
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds} ثانية`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} دقيقة`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours < 24) return `${hours} ساعة${remainingMinutes > 0 ? ` و${remainingMinutes} دقيقة` : ''}`;
  const days = Math.floor(hours / 24);
  return `${days} يوم`;
}

/**
 * الحصول على التحية حسب الوقت
 */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'طابت ليلتك';
  if (hour < 12) return 'صباحك قرآن';
  if (hour < 17) return 'طابت ظهيرتك';
  if (hour < 21) return 'مساك قرآن';
  return 'طابت ليلتك';
}

/**
 * اختصار النص
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + '…';
}

/**
 * تنسيق اسم الدولة بالعربية
 */
export function formatCountry(code: string): string {
  const countries: Record<string, string> = {
    SA: 'السعودية',
    AE: 'الإمارات',
    KW: 'الكويت',
    BH: 'البحرين',
    QA: 'قطر',
    OM: 'عُمان',
    EG: 'مصر',
    JO: 'الأردن',
    PS: 'فلسطين',
    IQ: 'العراق',
    SY: 'سوريا',
    LB: 'لبنان',
    MA: 'المغرب',
    DZ: 'الجزائر',
    TN: 'تونس',
    LY: 'ليبيا',
    SD: 'السودان',
    YE: 'اليمن',
    TR: 'تركيا',
    MY: 'ماليزيا',
    ID: 'إندونيسيا',
    PK: 'باكستان',
    IR: 'إيران',
  };
  return countries[code] || code;
}

/**
 * إنشاء معرف جهاز مجهول
 */
export function generateDeviceId(): string {
  return `device_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * تنظيف النص للبحث
 */
export function sanitizeSearchQuery(query: string): string {
  return query
    .replace(/[<>\"'&]/g, '')
    .trim()
    .slice(0, 200);
}
