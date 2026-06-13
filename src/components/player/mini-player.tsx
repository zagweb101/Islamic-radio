'use client';

import { usePlayerStore } from '@/stores/player-store';
import { Play, Pause, Radio } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function MiniPlayer() {
  const { currentStation, isPlaying, playerState, togglePlay, getPlayerMessage } = usePlayerStore();

  if (!currentStation) return null;

  const isConnecting = playerState === 'CONNECTING' || playerState === 'BUFFERING' || playerState === 'RECONNECTING';
  const message = getPlayerMessage();

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 safe-bottom">
      <Link href="/station/player" className="block">
        <div className="glass mx-2 rounded-xl p-3 flex items-center gap-3 shadow-lg">
          {/* شعار المحطة */}
          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-sakina-elevated flex-shrink-0">
            {currentStation.logo ? (
              <Image
                src={currentStation.logo}
                alt={currentStation.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Radio className="w-5 h-5 text-sakina-emerald-glow" />
              </div>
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

          {/* معلومات المحطة */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-foreground">
              {currentStation.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {message || (currentStation.countryCode ? `${currentStation.country}` : 'بث مباشر')}
            </p>
          </div>

          {/* زر التشغيل */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              togglePlay();
            }}
            className="w-10 h-10 rounded-full bg-sakina-emerald flex items-center justify-center text-sakina-bg hover:bg-sakina-emerald-glow transition-colors touch-manipulation"
            aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
          >
            {isConnecting ? (
              <div className="w-4 h-4 border-2 border-sakina-bg border-t-transparent rounded-full animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current mr-[-2px]" />
            )}
          </button>
        </div>
      </Link>
    </div>
  );
}
