'use client';

import type { Station } from '@/types';
import { usePlayerStore } from '@/stores/player-store';
import { SakinaLogo, LiveBadge, IslamicPattern } from '@/components/layout/sakina-brand';
import { ErrorState } from '@/components/states';
import { cn } from '@/lib/utils';
import { Play, Pause, Heart, Share2, Flag, ChevronLeft, Radio, Volume2, Timer } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface StationDetailClientProps {
  station: Station | null;
}

export function StationDetailClient({ station }: StationDetailClientProps) {
  const { currentStation, isPlaying, playerState, playStation, togglePlay } = usePlayerStore();

  if (!station) {
    return (
      <div className="min-h-screen">
        <header className="sticky top-0 z-30 glass px-4 py-3">
          <div className="flex items-center gap-3 max-w-5xl mx-auto">
            <Link href="/" className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground">
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>
        </header>
        <ErrorState message="المحطة غير موجودة أو غير متاحة" />
      </div>
    );
  }

  const isCurrent = currentStation?.uuid === station.uuid;
  const isStationPlaying = isCurrent && isPlaying;
  const isConnecting = isCurrent && (playerState === 'CONNECTING' || playerState === 'BUFFERING');

  const handlePlay = () => {
    if (isCurrent) {
      togglePlay();
    } else {
      playStation({
        uuid: station.uuid,
        name: station.nameAr || station.name,
        logo: station.customLogo || station.logo,
        countryCode: station.countryCode,
        country: station.country,
        category: station.categoryNameAr,
        streamUrl: station.resolvedUrl || station.streamUrl,
        isHls: station.isHls,
        codec: station.codec,
        bitrate: station.bitrate,
      });
    }
  };

  return (
    <div className="min-h-screen relative">
      <IslamicPattern />

      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <Link href="/" className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <SakinaLogo size="sm" showText={false} />
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        {/* شعار المحطة */}
        <div className={cn(
          'w-32 h-32 rounded-full mx-auto mb-6 relative overflow-hidden',
          isStationPlaying && 'animate-halo'
        )}>
          <div className="w-32 h-32 rounded-full bg-sakina-surface border-2 border-sakina-emerald/30 flex items-center justify-center overflow-hidden">
            {station.logo || station.customLogo ? (
              <Image
                src={station.customLogo || station.logo!}
                alt={station.nameAr || station.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <Radio className="w-12 h-12 text-sakina-emerald-glow" />
            )}
          </div>
        </div>

        {/* معلومات المحطة */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <LiveBadge />
            {station.codec && (
              <span className="text-[10px] text-muted-foreground font-mono">
                {station.codec} {station.bitrate ? `${station.bitrate}kbps` : ''}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-heading font-bold text-foreground mb-1">
            {station.nameAr || station.name}
          </h1>
          <p className="text-muted-foreground">
            {station.country}
            {station.categoryNameAr && ` · ${station.categoryNameAr}`}
          </p>
        </div>

        {/* أزرار التحكم */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-red-400 transition-colors touch-manipulation">
            <Heart className="w-6 h-6" />
          </button>

          <button
            onClick={handlePlay}
            className={cn(
              'w-16 h-16 rounded-full flex items-center justify-center transition-colors touch-manipulation',
              isStationPlaying
                ? 'bg-sakina-emerald text-sakina-bg glow-emerald-lg'
                : 'bg-sakina-emerald text-sakina-bg hover:bg-sakina-emerald-glow'
            )}
            aria-label={isStationPlaying ? 'إيقاف' : 'تشغيل'}
          >
            {isConnecting ? (
              <div className="w-7 h-7 border-3 border-sakina-bg border-t-transparent rounded-full animate-spin" />
            ) : isStationPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current mr-[-3px]" />
            )}
          </button>

          <Link
            href="/station/player"
            className="w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-sakina-emerald-glow transition-colors touch-manipulation"
          >
            <Volume2 className="w-6 h-6" />
          </Link>
        </div>

        {/* أزرار إضافية */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation">
            <Timer className="w-5 h-5" />
            <span className="text-[10px]">مؤقت</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation">
            <Flag className="w-5 h-5" />
            <span className="text-[10px]">إبلاغ</span>
          </button>
        </div>

        {/* الوسوم */}
        {station.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {station.tags.slice(0, 6).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-sakina-surface border border-border text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
