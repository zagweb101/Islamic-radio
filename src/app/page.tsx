'use client';

import { usePlayerStore } from '@/stores/player-store';
import { usePlayStation } from '@/hooks/use-play-station';
import { Radio, Play, Pause, Heart, ChevronLeft } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import type { Station } from '@/types';
import { SakinaLogo, LiveBadge, SectionHeader, IslamicPattern } from '@/components/layout/sakina-brand';
import { StationCard } from '@/components/station/station-card';
import { StationCardSkeleton, ErrorState } from '@/components/states';
import { getGreeting } from '@/lib/utils';
import { MOOD_CATEGORIES, COUNTRY_CATEGORIES, RECITER_CATEGORIES } from '@/lib/constants';

export default function HomePage() {
  const { currentStation, isPlaying, playerState } = usePlayerStore();
  const handlePlayStation = usePlayStation();
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [featuredStations, setFeaturedStations] = useState<Station[]>([]);
  const [popularStations, setPopularStations] = useState<Station[]>([]);
  const [quranStations, setQuranStations] = useState<Station[]>([]);
  const [islamicArabicStations, setIslamicArabicStations] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // تحديث التحية والوقت
  useEffect(() => {
    const update = () => {
      setGreeting(getGreeting());
      setCurrentTime(
        new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })
      );
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  // جلب البيانات من API
  const fetchHomeData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/radio/home');
      const data = await response.json();
      if (data.success && data.data) {
        setFeaturedStations(data.data.featured || []);
        setPopularStations(data.data.popular || []);
        setQuranStations(data.data.quran || []);
        setIslamicArabicStations(data.data.islamicArabic || []);
      }
    } catch {
      setError('فشل تحميل البيانات');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomeData();
  }, [fetchHomeData]);

  return (
    <div className="min-h-screen relative">
      <IslamicPattern />

      {/* رأس التطبيق */}
      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <SakinaLogo size="sm" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-mono">
              {currentTime}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 pb-8 relative">
        {/* التحية */}
        <section className="mt-6 mb-8">
          <h2 className="text-2xl font-heading font-bold text-foreground">
            {greeting}
          </h2>
          <p className="text-muted-foreground mt-1">
            اختر ما يطمئن له قلبك
          </p>
        </section>

        {/* محطة مميزة */}
        {featuredStations.length > 0 && (
          <section className="mb-8">
            {featuredStations.slice(0, 1).map((station) => (
              <div
                key={station.uuid}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-l from-sakina-emerald/20 via-sakina-elevated to-sakina-surface p-6 border border-sakina-emerald/20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-sakina-emerald/20 flex items-center justify-center flex-shrink-0">
                    {station.logo || station.customLogo ? (
                      <img
                        src={station.customLogo || station.logo}
                        alt={station.nameAr || station.name}
                        className="w-full h-full object-cover rounded-2xl"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          const parent = (e.target as HTMLImageElement).parentElement;
                          if (parent) {
                            parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-10 h-10 text-sakina-emerald-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg></div>';
                          }
                        }}
                      />
                    ) : (
                      <Radio className="w-10 h-10 text-sakina-emerald-glow" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <LiveBadge />
                      {station.codec && (
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {station.codec} {station.bitrate}kbps
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-heading font-bold text-foreground truncate">
                      {station.nameAr || station.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {station.country}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="w-10 h-10 rounded-full border border-sakina-emerald/30 flex items-center justify-center text-sakina-emerald-glow hover:bg-sakina-emerald/10 transition-colors touch-manipulation"
                      aria-label="أضف إلى المفضلة"
                    >
                      <Heart className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handlePlayStation(station)}
                      className="w-14 h-14 rounded-full bg-sakina-emerald flex items-center justify-center text-sakina-bg hover:bg-sakina-emerald-glow transition-colors glow-emerald touch-manipulation"
                      aria-label={currentStation?.uuid === station.uuid && isPlaying ? 'إيقاف' : 'تشغيل'}
                    >
                      {currentStation?.uuid === station.uuid && isPlaying ? (
                        <Pause className="w-7 h-7 fill-current" />
                      ) : currentStation?.uuid === station.uuid && (playerState === 'CONNECTING' || playerState === 'BUFFERING') ? (
                        <div className="w-6 h-6 border-2 border-sakina-bg border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Play className="w-7 h-7 fill-current mr-[-3px]" />
                      )}
                    </button>
                  </div>
                </div>
                {/* موجات متحركة عند التشغيل */}
                {currentStation?.uuid === station.uuid && isPlaying && (
                  <div className="absolute bottom-3 left-4 flex gap-0.5">
                    {[0, 0.2, 0.4, 0.6, 0.8].map((delay, i) => (
                      <span
                        key={i}
                        className="w-0.5 h-4 bg-sakina-emerald-glow rounded-full animate-sound-wave opacity-50"
                        style={{ animationDelay: `${delay}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* استمع حسب حالتك */}
        <section className="mb-8">
          <SectionHeader
            title="استمع حسب حالتك"
            action={
              <a href="/discover" className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                الكل
                <ChevronLeft className="w-4 h-4" />
              </a>
            }
          />
          <div className="flex gap-3 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4 custom-scrollbar">
            {MOOD_CATEGORIES.map((mood) => (
              <a
                key={mood.slug}
                href={`/category/${mood.slug}`}
                className="flex flex-col items-center gap-2 min-w-[90px] p-4 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-colors touch-manipulation"
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span className="text-xs text-foreground font-medium text-center leading-tight">
                  {mood.nameAr}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* محطات القرآن الكريم */}
        <section className="mb-8">
          <SectionHeader
            title="محطات القرآن الكريم"
            action={
              <a href="/category/quran" className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                المزيد
                <ChevronLeft className="w-4 h-4" />
              </a>
            }
          />

          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <StationCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <ErrorState message={error} />
          ) : quranStations.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {quranStations.map((station) => (
                <StationCard
                  key={station.uuid}
                  station={station}
                  isPlaying={currentStation?.uuid === station.uuid && isPlaying}
                  isCurrent={currentStation?.uuid === station.uuid}
                  onPlay={() => handlePlayStation(station)}
                />
              ))}
            </div>
          ) : (
            <ErrorState message="لم يتم العثور على محطات حاليًا. جرّب تحديث الصفحة." />
          )}
        </section>

        {/* قراء القرآن */}
        <section className="mb-8">
          <SectionHeader
            title="قراء القرآن"
            action={
              <a href="/category/reciters" className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                المزيد
                <ChevronLeft className="w-4 h-4" />
              </a>
            }
          />
          <div className="flex gap-3 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4 custom-scrollbar">
            {RECITER_CATEGORIES.map((reciter) => (
              <a
                key={reciter.slug}
                href={`/category/${reciter.slug}`}
                className="flex flex-col items-center gap-2 min-w-[100px] p-4 rounded-xl bg-sakina-surface border border-border hover:border-sakina-gold/40 transition-colors touch-manipulation"
              >
                <span className="text-2xl">{reciter.emoji}</span>
                <span className="text-[11px] text-foreground font-medium text-center leading-tight">
                  {reciter.nameAr}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* محطات إسلامية عربية */}
        {!isLoading && islamicArabicStations.length > 0 && (
          <section className="mb-8">
            <SectionHeader
              title="محطات إسلامية عربية"
              action={
                <a href="/discover" className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                  المزيد
                  <ChevronLeft className="w-4 h-4" />
                </a>
              }
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {islamicArabicStations.map((station) => (
                <StationCard
                  key={station.uuid}
                  station={station}
                  isPlaying={currentStation?.uuid === station.uuid && isPlaying}
                  isCurrent={currentStation?.uuid === station.uuid}
                  onPlay={() => handlePlayStation(station)}
                />
              ))}
            </div>
          </section>
        )}

        {/* الأكثر استماعاً */}
        {!isLoading && popularStations.length > 0 && (
          <section className="mb-8">
            <SectionHeader title="الأكثر استماعاً" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {popularStations.map((station) => (
                <StationCard
                  key={station.uuid}
                  station={station}
                  isPlaying={currentStation?.uuid === station.uuid && isPlaying}
                  isCurrent={currentStation?.uuid === station.uuid}
                  onPlay={() => handlePlayStation(station)}
                />
              ))}
            </div>
          </section>
        )}

        {/* تصفح بالبلد */}
        <section className="mb-8">
          <SectionHeader
            title="تصفح بالبلد"
            action={
              <a href="/discover" className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                الكل
                <ChevronLeft className="w-4 h-4" />
              </a>
            }
          />
          <div className="flex gap-3 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4 custom-scrollbar">
            {COUNTRY_CATEGORIES.slice(0, 12).map((country) => (
              <a
                key={country.slug}
                href={`/category/${country.slug}`}
                className="flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-colors touch-manipulation"
              >
                <span className="text-2xl">{country.emoji}</span>
                <span className="text-[11px] text-foreground font-medium text-center leading-tight">
                  {country.nameAr}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* رسالة ترحيبية */}
        <section className="mb-8">
          <div className="text-center py-8">
            <p className="text-sakina-gold text-sm font-heading mb-2">
              صوتٌ يطمئن له القلب
            </p>
            <p className="text-muted-foreground text-xs">
              سكينة - إذاعات إسلامية مختارة بعناية
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
