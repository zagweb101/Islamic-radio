'use client';

import { usePlayerStore } from '@/stores/player-store';
import { Radio, Play, Pause, Heart, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import type { Station } from '@/types';
import { SakinaLogo, LiveBadge, SectionHeader, IslamicPattern } from '@/components/layout/sakina-brand';
import { StationCard } from '@/components/station/station-card';
import { StationCardSkeleton, ErrorState, LoadingState } from '@/components/states';
import { getGreeting } from '@/lib/utils';

export default function HomePage() {
  const { currentStation, isPlaying, playerState, playStation, togglePlay } = usePlayerStore();
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [featuredStations, setFeaturedStations] = useState<Station[]>([]);
  const [popularStations, setPopularStations] = useState<Station[]>([]);
  const [quranStations, setQuranStations] = useState<Station[]>([]);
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

  const handlePlayStation = (station: Station) => {
    if (currentStation?.uuid === station.uuid) {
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

  // محطات تجريبية عند عدم توفر بيانات API
  const DEMO_STATIONS: Station[] = [
    {
      uuid: 'demo-1',
      name: 'إذاعة القرآن الكريم',
      streamUrl: 'https://stream.radiojar.com/quran-mp3',
      resolvedUrl: 'https://stream.radiojar.com/quran-mp3',
      countryCode: 'SA',
      country: 'السعودية',
      language: 'Arabic',
      tags: ['quran', 'islam'],
      codec: 'MP3',
      bitrate: 128,
      isHls: false,
      isFeatured: true,
      status: 'APPROVED',
      votes: 500,
      clickCount: 10000,
      lastCheckOk: true,
      islamicScore: 30,
      source: 'radio-browser',
    },
    {
      uuid: 'demo-2',
      name: 'إذاعة الحرم المكي',
      nameAr: 'إذاعة الحرم المكي',
      streamUrl: 'https://stream.radiojar.com/makkah-mp3',
      resolvedUrl: 'https://stream.radiojar.com/makkah-mp3',
      countryCode: 'SA',
      country: 'السعودية',
      language: 'Arabic',
      tags: ['makkah', 'quran', 'islam'],
      codec: 'MP3',
      bitrate: 128,
      isHls: false,
      isFeatured: true,
      status: 'FEATURED',
      votes: 800,
      clickCount: 20000,
      lastCheckOk: true,
      islamicScore: 40,
      source: 'radio-browser',
      categoryNameAr: 'إذاعات الحرمين',
    },
    {
      uuid: 'demo-3',
      name: 'إذاعة السنة النبوية',
      nameAr: 'إذاعة السنة النبوية',
      streamUrl: 'https://stream.radiojar.com/sunnah-mp3',
      resolvedUrl: 'https://stream.radiojar.com/sunnah-mp3',
      countryCode: 'SA',
      country: 'السعودية',
      language: 'Arabic',
      tags: ['sunna', 'hadith', 'islam'],
      codec: 'MP3',
      bitrate: 128,
      isHls: false,
      isFeatured: false,
      status: 'APPROVED',
      votes: 300,
      clickCount: 5000,
      lastCheckOk: true,
      islamicScore: 25,
      source: 'radio-browser',
      categoryNameAr: 'دروس ومحاضرات',
    },
  ];

  const displayFeatured = featuredStations.length > 0 ? featuredStations : DEMO_STATIONS.slice(0, 1);
  const displayPopular = popularStations.length > 0 ? popularStations : [];
  const displayQuran = quranStations.length > 0 ? quranStations : DEMO_STATIONS;
  const displayStations = [...displayQuran, ...displayPopular].length > 0
    ? [...displayQuran, ...displayPopular]
    : DEMO_STATIONS;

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
        <section className="mb-8">
          {displayFeatured.map((station) => (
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
                        (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg class="w-10 h-10 text-sakina-emerald-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg></div>';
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

        {/* استمع حسب حالتك */}
        <section className="mb-8">
          <SectionHeader
            title="استمع حسب حالتك"
            action={
              <button className="flex items-center gap-1 text-sm text-sakina-emerald-glow hover:underline">
                الكل
                <ChevronLeft className="w-4 h-4" />
              </button>
            }
          />
          <div className="flex gap-3 overflow-x-auto scroll-snap-x pb-2 -mx-4 px-4 custom-scrollbar">
            {[
              { label: 'صباحك قرآن', icon: '🌅', slug: 'quran' },
              { label: 'تلاوة هادئة', icon: '🌙', slug: 'recitations' },
              { label: 'أذكار وأدعية', icon: '🤲', slug: 'adhkar' },
              { label: 'دروس ومحاضرات', icon: '📖', slug: 'lectures' },
              { label: 'الأسرة والطفل', icon: '👨‍👩‍👧', slug: 'family' },
              { label: 'إذاعات الحرمين', icon: '🕋', slug: 'haramain' },
            ].map((mood) => (
              <a
                key={mood.slug}
                href={`/category/${mood.slug}`}
                className="flex flex-col items-center gap-2 min-w-[90px] p-4 rounded-xl bg-sakina-surface border border-border hover:border-sakina-emerald/30 transition-colors touch-manipulation"
              >
                <span className="text-2xl">{mood.icon}</span>
                <span className="text-xs text-foreground font-medium text-center leading-tight">
                  {mood.label}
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
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {displayStations.map((station) => (
                <StationCard
                  key={station.uuid}
                  station={station}
                  isPlaying={currentStation?.uuid === station.uuid && isPlaying}
                  isCurrent={currentStation?.uuid === station.uuid}
                  onPlay={() => handlePlayStation(station)}
                />
              ))}
            </div>
          )}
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
