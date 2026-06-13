'use client';

import type { Station } from '@/types';
import { usePlayerStore } from '@/stores/player-store';
import { StationCard } from '@/components/station/station-card';
import { SectionHeader, IslamicPattern } from '@/components/layout/sakina-brand';
import { EmptyState, LoadingState } from '@/components/states';
import { ChevronLeft, Radio } from 'lucide-react';
import Link from 'next/link';

interface CategoryPageClientProps {
  categoryName: string;
  slug: string;
  initialStations: Station[];
}

export function CategoryPageClient({ categoryName, slug, initialStations }: CategoryPageClientProps) {
  const { currentStation, isPlaying, playStation, togglePlay } = usePlayerStore();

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

  const categoryIcons: Record<string, string> = {
    quran: '📖',
    haramain: '🕋',
    recitations: '🎙️',
    adhkar: '🤲',
    lectures: '📚',
    family: '👨‍👩‍👧',
    nasheed: '🎵',
    saudi: '🇸🇦',
    egypt: '🇪🇬',
    gulf: '🌊',
    maghreb: '🌍',
    world: '🌏',
  };

  return (
    <div className="min-h-screen relative">
      <IslamicPattern />

      <header className="sticky top-0 z-30 glass px-4 py-3">
        <div className="flex items-center gap-3 max-w-5xl mx-auto">
          <Link href="/discover" className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground touch-manipulation">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <span className="text-2xl">{categoryIcons[slug] || '📻'}</span>
          <h1 className="text-lg font-heading font-bold">{categoryName}</h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {initialStations.length === 0 ? (
          <EmptyState message="لا توجد محطات في هذا التصنيف حاليًا" />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {initialStations.map((station) => (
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
      </div>
    </div>
  );
}
