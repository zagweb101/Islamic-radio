// ====================================
// سَكِينَة | SAKINA Radio
// Hook مشترك لتشغيل المحطات
// ====================================

import { useCallback } from 'react';
import type { Station, PlayerStation } from '@/types';
import { usePlayerStore } from '@/stores/player-store';

/**
 * تحويل Station إلى PlayerStation
 */
function stationToPlayerStation(station: Station): PlayerStation {
  return {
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
  };
}

/**
 * Hook مشترك لتشغيل/إيقاف المحطة - يمنع تكرار المنطق
 */
export function usePlayStation() {
  const { currentStation, playStation, togglePlay } = usePlayerStore();

  const handlePlayStation = useCallback(
    (station: Station) => {
      if (currentStation?.uuid === station.uuid) {
        togglePlay();
      } else {
        playStation(stationToPlayerStation(station));
      }
    },
    [currentStation, playStation, togglePlay]
  );

  return handlePlayStation;
}
