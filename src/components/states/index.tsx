'use client';

import { cn } from '@/lib/utils';
import { Radio, WifiOff, Search, Heart, AlertCircle, Loader2 } from 'lucide-react';

interface StateProps {
  className?: string;
  message?: string;
}

// حالة التحميل - Skeleton
export function StationCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-xl bg-sakina-surface border border-border p-4 animate-pulse', className)}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 rounded-xl bg-sakina-elevated" />
        <div className="w-9 h-9 rounded-full bg-sakina-elevated" />
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-sakina-elevated rounded w-3/4" />
        <div className="h-3 bg-sakina-elevated rounded w-1/2" />
      </div>
    </div>
  );
}

export function StationListSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
          <div className="w-10 h-10 rounded-lg bg-sakina-elevated flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-sakina-elevated rounded w-3/4" />
            <div className="h-3 bg-sakina-elevated rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// حالة فارغة
export function EmptyState({ message, className }: StateProps) {
  return (
    <div className={cn('text-center py-12 px-4', className)}>
      <div className="w-16 h-16 rounded-2xl bg-sakina-surface flex items-center justify-center mx-auto mb-4">
        <Radio className="w-8 h-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground">{message || 'لا توجد بيانات'}</p>
    </div>
  );
}

export function EmptyFavorites({ className }: StateProps) {
  return (
    <div className={cn('text-center py-12 px-4', className)}>
      <div className="w-16 h-16 rounded-2xl bg-sakina-surface flex items-center justify-center mx-auto mb-4">
        <Heart className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-heading font-bold mb-2">لا توجد محطات مفضلة</h3>
      <p className="text-muted-foreground text-sm">
        أضف محطاتك المفضلة بالضغط على أيقونة القلب
      </p>
    </div>
  );
}

export function EmptySearch({ className }: StateProps) {
  return (
    <div className={cn('text-center py-12 px-4', className)}>
      <div className="w-16 h-16 rounded-2xl bg-sakina-surface flex items-center justify-center mx-auto mb-4">
        <Search className="w-8 h-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground">
        لم نعثر على محطة مطابقة، جرّب اسمًا أو تصنيفًا آخر
      </p>
    </div>
  );
}

// حالة الخطأ
export function ErrorState({ message, className }: StateProps) {
  return (
    <div className={cn('text-center py-12 px-4', className)}>
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-lg font-heading font-bold mb-2">حدث خطأ</h3>
      <p className="text-muted-foreground text-sm">
        {message || 'حدث خطأ غير متوقع، حاول مرة أخرى'}
      </p>
    </div>
  );
}

// حالة عدم الاتصال
export function OfflineState({ className }: StateProps) {
  return (
    <div className={cn('text-center py-12 px-4', className)}>
      <div className="w-16 h-16 rounded-2xl bg-sakina-gold/10 flex items-center justify-center mx-auto mb-4">
        <WifiOff className="w-8 h-8 text-sakina-gold" />
      </div>
      <h3 className="text-lg font-heading font-bold mb-2">لا يوجد اتصال بالإنترنت</h3>
      <p className="text-muted-foreground text-sm">
        البث يحتاج اتصالًا بالإنترنت
      </p>
    </div>
  );
}

// حالة التحميل
export function LoadingState({ message, className }: StateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 gap-3', className)}>
      <Loader2 className="w-8 h-8 text-sakina-emerald-glow animate-spin" />
      <p className="text-sm text-muted-foreground">{message || 'جارٍ التحميل…'}</p>
    </div>
  );
}
