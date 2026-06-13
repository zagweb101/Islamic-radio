'use client';

import { cn } from '@/lib/utils';
import { Radio } from 'lucide-react';
import Image from 'next/image';
import type { Station } from '@/types';
import { LiveBadge } from '@/components/layout/sakina-brand';

interface StationCardProps {
  station: Station;
  isPlaying?: boolean;
  isCurrent?: boolean;
  onPlay?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function StationCard({
  station,
  isPlaying = false,
  isCurrent = false,
  onPlay,
  onFavorite,
  isFavorite = false,
  size = 'md',
}: StationCardProps) {
  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
  };

  const iconSizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div
      className={cn(
        'group rounded-xl bg-sakina-surface border transition-all',
        isCurrent
          ? 'border-sakina-emerald/50 glow-emerald'
          : 'border-border hover:border-sakina-emerald/30',
        sizeClasses[size]
      )}
    >
      <div className="flex items-start justify-between mb-3">
        {/* شعار المحطة */}
        <div className={cn(
          'rounded-xl bg-sakina-elevated flex items-center justify-center relative overflow-hidden',
          iconSizes[size]
        )}>
          {station.logo ? (
            <Image
              src={station.logo}
              alt={station.name}
              fill
              className="object-cover"
              unoptimized
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <Radio className={cn(
              'text-sakina-emerald-glow',
              size === 'sm' ? 'w-5 h-5' : size === 'md' ? 'w-6 h-6' : 'w-8 h-8'
            )} />
          )}
          {/* مؤشر التشغيل */}
          {isPlaying && (
            <div className="absolute inset-0 bg-sakina-emerald/20 flex items-center justify-center">
              <div className="flex gap-0.5">
                <span className="w-0.5 h-3 bg-sakina-emerald-glow rounded-full animate-sound-wave" />
                <span className="w-0.5 h-3 bg-sakina-emerald-glow rounded-full animate-sound-wave [animation-delay:0.2s]" />
                <span className="w-0.5 h-3 bg-sakina-emerald-glow rounded-full animate-sound-wave [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* أزرار */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onFavorite}
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center transition-colors touch-manipulation',
              isFavorite
                ? 'text-red-400'
                : 'text-muted-foreground hover:text-red-400'
            )}
            aria-label={isFavorite ? 'إزالة من المفضلة' : 'أضف إلى المفضلة'}
          >
            <svg
              className={cn('w-4 h-4', isFavorite && 'fill-current')}
              viewBox="0 0 24 24"
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button
            onClick={onPlay}
            className={cn(
              'w-9 h-9 rounded-full flex items-center justify-center transition-colors touch-manipulation',
              isPlaying
                ? 'bg-sakina-emerald text-sakina-bg'
                : 'bg-sakina-elevated text-muted-foreground hover:text-sakina-emerald-glow'
            )}
            aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
          >
            {isPlaying ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
            ) : (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* معلومات المحطة */}
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <h3 className={cn(
            'font-medium text-foreground truncate',
            size === 'sm' ? 'text-xs' : 'text-sm'
          )}>
            {station.nameAr || station.name}
          </h3>
          {isCurrent && <LiveBadge />}
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {station.country}
          {station.categoryNameAr && ` · ${station.categoryNameAr}`}
        </p>
        {station.codec && (
          <p className="text-[10px] text-muted-foreground/60 font-mono mt-0.5">
            {station.codec}
            {station.bitrate ? ` ${station.bitrate}kbps` : ''}
          </p>
        )}
      </div>
    </div>
  );
}

// بطاقة محطة أفقية للقوائم
interface StationListItemProps {
  station: Station;
  isPlaying?: boolean;
  isCurrent?: boolean;
  onPlay?: () => void;
}

export function StationListItem({
  station,
  isPlaying,
  isCurrent,
  onPlay,
}: StationListItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl transition-colors',
        isCurrent
          ? 'bg-sakina-elevated border border-sakina-emerald/30'
          : 'hover:bg-sakina-surface'
      )}
    >
      <div className="w-10 h-10 rounded-lg bg-sakina-elevated flex items-center justify-center relative overflow-hidden flex-shrink-0">
        {station.logo ? (
          <Image src={station.logo} alt={station.name} fill className="object-cover" unoptimized />
        ) : (
          <Radio className="w-5 h-5 text-sakina-emerald-glow" />
        )}
        {isPlaying && (
          <div className="absolute inset-0 bg-sakina-emerald/20 flex items-center justify-center">
            <div className="flex gap-0.5">
              <span className="w-0.5 h-2.5 bg-sakina-emerald-glow rounded-full animate-sound-wave" />
              <span className="w-0.5 h-2.5 bg-sakina-emerald-glow rounded-full animate-sound-wave [animation-delay:0.2s]" />
              <span className="w-0.5 h-2.5 bg-sakina-emerald-glow rounded-full animate-sound-wave [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{station.nameAr || station.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {station.country}
        </p>
      </div>

      <button
        onClick={onPlay}
        className={cn(
          'w-9 h-9 rounded-full flex items-center justify-center transition-colors touch-manipulation flex-shrink-0',
          isPlaying ? 'bg-sakina-emerald text-sakina-bg' : 'text-muted-foreground hover:text-sakina-emerald-glow'
        )}
        aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
      >
        {isPlaying ? (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
        ) : (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3" /></svg>
        )}
      </button>
    </div>
  );
}
