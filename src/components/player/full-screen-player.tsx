'use client';

import { usePlayerStore } from '@/stores/player-store';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Heart,
  Share2,
  Timer,
  Radio,
  ExternalLink,
  Flag,
  ListMusic,
} from 'lucide-react';
import Image from 'next/image';
import { LiveBadge } from '@/components/layout/sakina-brand';

export function FullScreenPlayer() {
  const {
    currentStation,
    isPlaying,
    isMuted,
    volume,
    playerState,
    streamType,
    sleepTimer,
    togglePlay,
    setVolume,
    toggleMute,
    nextStation,
    previousStation,
    getPlayerMessage,
  } = usePlayerStore();

  if (!currentStation) return null;

  const message = getPlayerMessage();
  const isConnecting = playerState === 'CONNECTING' || playerState === 'BUFFERING' || playerState === 'RECONNECTING';

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* خلفية فنية */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sakina-emerald/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sakina-emerald/5 rounded-full blur-3xl" />
      </div>

      <div className="relative flex flex-col h-full max-w-lg mx-auto w-full">
        {/* شريط العنوان */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation"
            aria-label="تصغير المشغل"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">يشغل الآن</p>
          </div>
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation"
            aria-label="قائمة التشغيل"
          >
            <ListMusic className="w-5 h-5" />
          </button>
        </div>

        {/* شعار المحطة مع الهالة */}
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className={cn(
            'w-48 h-48 rounded-full flex items-center justify-center relative mb-8',
            isPlaying && 'animate-halo'
          )}>
            {/* هالة خارجية */}
            {isPlaying && (
              <div className="absolute -inset-4 rounded-full border border-sakina-emerald/20 animate-breathe" />
            )}

            {/* شعار المحطة */}
            <div className="w-48 h-48 rounded-full bg-sakina-surface border-2 border-sakina-emerald/30 overflow-hidden flex items-center justify-center">
              {currentStation.logo ? (
                <Image
                  src={currentStation.logo}
                  alt={currentStation.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-sakina-elevated flex items-center justify-center">
                  <Radio className="w-10 h-10 text-sakina-emerald-glow" />
                </div>
              )}
            </div>
          </div>

          {/* معلومات المحطة */}
          <div className="text-center w-full mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <LiveBadge />
              {streamType && (
                <span className="text-[10px] text-muted-foreground font-mono">
                  {streamType}
                </span>
              )}
            </div>
            <h2 className="text-xl font-heading font-bold text-foreground mb-1 truncate">
              {currentStation.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {currentStation.country || 'بث إذاعي'}
            </p>

            {/* رسالة الحالة */}
            {message && (
              <p className="text-xs text-sakina-gold mt-2" role="status" aria-live="polite">
                {message}
              </p>
            )}
          </div>
        </div>

        {/* أزرار التحكم */}
        <div className="px-8 pb-4">
          {/* أزرار السابق والتالي */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <button
              onClick={previousStation}
              className="w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="المحطة السابقة"
            >
              <SkipForward className="w-6 h-6" />
            </button>

            <button
              onClick={togglePlay}
              className={cn(
                'w-16 h-16 rounded-full flex items-center justify-center transition-colors touch-manipulation',
                isPlaying
                  ? 'bg-sakina-emerald text-sakina-bg glow-emerald-lg'
                  : 'bg-sakina-emerald text-sakina-bg hover:bg-sakina-emerald-glow'
              )}
              aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
            >
              {isConnecting ? (
                <div className="w-7 h-7 border-3 border-sakina-bg border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-7 h-7 fill-current" />
              ) : (
                <Play className="w-7 h-7 fill-current mr-[-3px]" />
              )}
            </button>

            <button
              onClick={nextStation}
              className="w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="المحطة التالية"
            >
              <SkipBack className="w-6 h-6" />
            </button>
          </div>

          {/* مستوى الصوت */}
          <div className="flex items-center gap-3 mb-6 px-4">
            <button
              onClick={toggleMute}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label={isMuted ? 'إلغاء الكتم' : 'كتم'}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="flex-1 h-1.5 bg-sakina-elevated rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sakina-emerald-glow"
              aria-label="مستوى الصوت"
            />
          </div>

          {/* أزرار إضافية */}
          <div className="flex items-center justify-around mb-6">
            <button
              className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="المفضلة"
            >
              <Heart className="w-5 h-5" />
              <span className="text-[10px]">المفضلة</span>
            </button>
            <button
              className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="مشاركة"
            >
              <Share2 className="w-5 h-5" />
              <span className="text-[10px]">مشاركة</span>
            </button>
            <button
              className={cn(
                'flex flex-col items-center gap-1 touch-manipulation',
                sleepTimer.isActive ? 'text-sakina-emerald-glow' : 'text-muted-foreground hover:text-foreground'
              )}
              aria-label="مؤقت النوم"
            >
              <Timer className="w-5 h-5" />
              <span className="text-[10px]">
                {sleepTimer.isActive ? `${sleepTimer.remainingMinutes} د` : 'مؤقت'}
              </span>
            </button>
            <button
              className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="فتح الموقع"
            >
              <ExternalLink className="w-5 h-5" />
              <span className="text-[10px]">الموقع</span>
            </button>
            <button
              className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground touch-manipulation"
              aria-label="إبلاغ"
            >
              <Flag className="w-5 h-5" />
              <span className="text-[10px]">إبلاغ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
