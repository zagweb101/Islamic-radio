// ====================================
// سَكِينَة | SAKINA Radio
// متجر حالة المشغل الصوتي - Zustand
// ====================================

import { create } from 'zustand';
import type { PlayerState, PlayerStation, SleepTimerState } from '@/types';
import { AUDIO_CONFIG, PLAYER_MESSAGES } from '@/lib/constants';

interface PlayerStore {
  // حالة التشغيل
  currentStation: PlayerStation | null;
  playerState: PlayerState;
  isPlaying: boolean;
  isLoading: boolean;
  isBuffering: boolean;
  isMuted: boolean;
  volume: number;
  error: string | null;
  retryCount: number;

  // قائمة التشغيل
  queue: PlayerStation[];
  queueIndex: number;

  // مؤقت النوم
  sleepTimer: SleepTimerState;

  // السجل والمفضلة
  recentlyPlayed: PlayerStation[];
  connectionStatus: 'online' | 'offline' | 'unknown';
  streamType: string | null;

  // الإجراءات
  playStation: (station: PlayerStation) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  nextStation: () => void;
  previousStation: () => void;
  addToQueue: (station: PlayerStation) => void;
  removeFromQueue: (index: number) => void;
  setPlayerState: (state: PlayerState) => void;
  setError: (error: string | null) => void;
  incrementRetry: () => void;
  resetRetry: () => void;
  startSleepTimer: (minutes: number) => void;
  cancelSleepTimer: () => void;
  addRecentlyPlayed: (station: PlayerStation) => void;
  setConnectionStatus: (status: 'online' | 'offline' | 'unknown') => void;
  setStreamType: (type: string | null) => void;
  getPlayerMessage: () => string;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  // الحالة الافتراضية
  currentStation: null,
  playerState: 'IDLE',
  isPlaying: false,
  isLoading: false,
  isBuffering: false,
  isMuted: false,
  volume: AUDIO_CONFIG.defaultVolume,
  error: null,
  retryCount: 0,

  queue: [],
  queueIndex: -1,

  sleepTimer: {
    isActive: false,
    remainingMinutes: 0,
    totalMinutes: 0,
    endTime: null,
  },

  recentlyPlayed: [],
  connectionStatus: typeof navigator !== 'undefined'
    ? navigator.onLine ? 'online' : 'offline'
    : 'unknown',
  streamType: null,

  // الإجراءات
  playStation: (station) => {
    set({
      currentStation: station,
      playerState: 'CONNECTING',
      isPlaying: false,
      isLoading: true,
      isBuffering: false,
      error: null,
      retryCount: 0,
      streamType: station.codec || (station.isHls ? 'HLS' : 'MP3'),
    });

    // إضافة إلى السجل
    get().addRecentlyPlayed(station);
  },

  play: () => {
    set({
      playerState: 'PLAYING',
      isPlaying: true,
      isLoading: false,
      isBuffering: false,
    });
  },

  pause: () => {
    set({
      playerState: 'PAUSED',
      isPlaying: false,
    });
  },

  stop: () => {
    set({
      playerState: 'IDLE',
      isPlaying: false,
      isLoading: false,
      isBuffering: false,
      error: null,
      retryCount: 0,
    });
  },

  togglePlay: () => {
    const { isPlaying, playerState } = get();
    if (isPlaying || playerState === 'PLAYING') {
      get().pause();
    } else {
      get().play();
    }
  },

  setVolume: (volume) => {
    set({
      volume: Math.max(0, Math.min(1, volume)),
      isMuted: volume === 0,
    });
  },

  toggleMute: () => {
    set((state) => ({ isMuted: !state.isMuted }));
  },

  nextStation: () => {
    const { queue, queueIndex } = get();
    if (queue.length === 0) return;

    const nextIndex = queueIndex + 1 < queue.length ? queueIndex + 1 : 0;
    set({ queueIndex: nextIndex });
    get().playStation(queue[nextIndex]);
  },

  previousStation: () => {
    const { queue, queueIndex } = get();
    if (queue.length === 0) return;

    const prevIndex = queueIndex - 1 >= 0 ? queueIndex - 1 : queue.length - 1;
    set({ queueIndex: prevIndex });
    get().playStation(queue[prevIndex]);
  },

  addToQueue: (station) => {
    set((state) => ({ queue: [...state.queue, station] }));
  },

  removeFromQueue: (index) => {
    set((state) => ({
      queue: state.queue.filter((_, i) => i !== index),
      queueIndex: state.queueIndex > index ? state.queueIndex - 1 : state.queueIndex,
    }));
  },

  setPlayerState: (playerState) => {
    const updates: Partial<PlayerStore> = { playerState };

    switch (playerState) {
      case 'PLAYING':
        updates.isPlaying = true;
        updates.isLoading = false;
        updates.isBuffering = false;
        updates.error = null;
        break;
      case 'BUFFERING':
        updates.isBuffering = true;
        updates.isLoading = true;
        updates.isPlaying = false;
        break;
      case 'CONNECTING':
        updates.isLoading = true;
        updates.isBuffering = false;
        updates.isPlaying = false;
        break;
      case 'PAUSED':
        updates.isPlaying = false;
        updates.isLoading = false;
        break;
      case 'ERROR':
        updates.isPlaying = false;
        updates.isLoading = false;
        updates.isBuffering = false;
        break;
      case 'RECONNECTING':
        updates.isLoading = true;
        updates.isBuffering = false;
        updates.isPlaying = false;
        break;
      case 'OFFLINE':
        updates.isPlaying = false;
        updates.isLoading = false;
        break;
      case 'IDLE':
        updates.isPlaying = false;
        updates.isLoading = false;
        updates.isBuffering = false;
        updates.error = null;
        break;
    }

    set(updates as Partial<PlayerStore>);
  },

  setError: (error) => {
    set({ error, playerState: 'ERROR', isPlaying: false, isLoading: false });
  },

  incrementRetry: () => {
    set((state) => ({ retryCount: state.retryCount + 1 }));
  },

  resetRetry: () => {
    set({ retryCount: 0 });
  },

  startSleepTimer: (minutes) => {
    const endTime = new Date(Date.now() + minutes * 60 * 1000);
    set({
      sleepTimer: {
        isActive: true,
        remainingMinutes: minutes,
        totalMinutes: minutes,
        endTime,
      },
    });
  },

  cancelSleepTimer: () => {
    set({
      sleepTimer: {
        isActive: false,
        remainingMinutes: 0,
        totalMinutes: 0,
        endTime: null,
      },
    });
  },

  addRecentlyPlayed: (station) => {
    set((state) => {
      const filtered = state.recentlyPlayed.filter((s) => s.uuid !== station.uuid);
      return {
        recentlyPlayed: [station, ...filtered].slice(0, 20),
      };
    });
  },

  setConnectionStatus: (status) => {
    set({ connectionStatus: status });
    if (status === 'offline') {
      set({ playerState: 'OFFLINE' });
    }
  },

  setStreamType: (type) => {
    set({ streamType: type });
  },

  getPlayerMessage: () => {
    const { playerState } = get();
    return PLAYER_MESSAGES[playerState] || '';
  },
}));
