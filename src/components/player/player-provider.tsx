'use client';

import { useEffect, useRef, useCallback } from 'react';
import { usePlayerStore } from '@/stores/player-store';
import { AUDIO_CONFIG, PLAYER_MESSAGES } from '@/lib/constants';


export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<unknown>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const volume = usePlayerStore((s) => s.volume);
  const isMuted = usePlayerStore((s) => s.isMuted);
  const currentStation = usePlayerStore((s) => s.currentStation);

  const setPlayerState = usePlayerStore((s) => s.setPlayerState);
  const setError = usePlayerStore((s) => s.setError);
  const incrementRetry = usePlayerStore((s) => s.incrementRetry);
  const resetRetry = usePlayerStore((s) => s.resetRetry);
  const setStreamType = usePlayerStore((s) => s.setStreamType);
  const addRecentlyPlayed = usePlayerStore((s) => s.addRecentlyPlayed);

  // إنشاء Audio Element مرة واحدة
  useEffect(() => {
    if (!audioRef.current && typeof window !== 'undefined') {
      const audio = new Audio();
      audio.preload = 'none';
      audioRef.current = audio;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  // تنظيف HLS عند تغيير المحطة
  const cleanupHls = useCallback(async () => {
    if (hlsRef.current) {
      const Hls = (await import('hls.js')).default;
      if (hlsRef.current instanceof Hls) {
        hlsRef.current.destroy();
      }
      hlsRef.current = null;
    }
  }, []);

  // بدء التشغيل - نستخدم refs لتجنب مشاكل الـ dependencies
  const startPlaybackRef = useRef<((url: string, isHls: boolean) => Promise<void>) | null>(null);

  // إعادة المحاولة عند الفشل
  const retryPlaybackRef = useRef<(() => void) | null>(null);

  retryPlaybackRef.current = () => {
    const maxRetries = AUDIO_CONFIG.maxRetries;
    const currentRetry = usePlayerStore.getState().retryCount;
    if (currentRetry >= maxRetries) {
      setError(PLAYER_MESSAGES.ERROR);
      return;
    }

    const delay = AUDIO_CONFIG.retryDelays[currentRetry] || 10000;
    setPlayerState('RECONNECTING');
    incrementRetry();

    const station = usePlayerStore.getState().currentStation;
    retryTimerRef.current = setTimeout(() => {
      if (station) {
        startPlaybackRef.current?.(station.streamUrl, station.isHls);
      }
    }, delay);
  };

  // بدء التشغيل
  startPlaybackRef.current = async (url: string, isHls: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;

    // إلغاء أي طلب سابق
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    await cleanupHls();
    audio.pause();
    audio.removeAttribute('src');

    setPlayerState('CONNECTING');

    try {
      if (isHls) {
        // التحقق من الدعم الأصلي لـ HLS
        if (audio.canPlayType('application/vnd.apple.mpegurl')) {
          audio.src = url;
          await audio.load();
          await audio.play();
        } else {
          // استخدام hls.js
          const Hls = (await import('hls.js')).default;
          if (Hls.isSupported()) {
            const hls = new Hls({
              maxBufferLength: AUDIO_CONFIG.hlsMaxBufferLength,
              maxMaxBufferLength: AUDIO_CONFIG.hlsMaxMaxBufferLength,
            });
            hlsRef.current = hls;
            hls.loadSource(url);
            hls.attachMedia(audio);
            hls.on(Hls.Events.MANIFEST_PARSED, async () => {
              try {
                await audio.play();
              } catch {
                setPlayerState('PAUSED');
              }
            });
            hls.on(Hls.Events.ERROR, (_event, data) => {
              if (data.fatal) {
                switch (data.type) {
                  case Hls.ErrorTypes.NETWORK_ERROR:
                    retryPlaybackRef.current?.();
                    break;
                  case Hls.ErrorTypes.MEDIA_ERROR:
                    hls.recoverMediaError();
                    break;
                  default:
                    cleanupHls();
                    setError(PLAYER_MESSAGES.ERROR);
                    break;
                }
              }
            });
          } else {
            setError('المتصفح لا يدعم تشغيل هذا البث');
            return;
          }
        }
      } else {
        // تشغيل MP3/AAC مباشرة
        audio.src = url;
        await audio.load();
        await audio.play();
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setPlayerState('PAUSED');
        return;
      }
      retryPlaybackRef.current?.();
    }
  };

  // تشغيل المحطة عند تغييرها
  useEffect(() => {
    if (!currentStation) return;

    resetRetry();
    startPlaybackRef.current?.(
      currentStation.streamUrl,
      currentStation.isHls
    );
    addRecentlyPlayed(currentStation);
    setStreamType(currentStation.codec || (currentStation.isHls ? 'HLS' : 'MP3'));

    return () => {
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, [currentStation?.uuid]); // eslint-disable-line react-hooks/exhaustive-deps

  // أحداث Audio Element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => {
      setPlayerState('PLAYING');
    };
    const onWaiting = () => {
      setPlayerState('BUFFERING');
    };
    const onPlaying = () => {
      setPlayerState('PLAYING');
    };
    const onPause = () => {
      if (usePlayerStore.getState().playerState !== 'RECONNECTING') {
        setPlayerState('PAUSED');
      }
    };
    const onError = () => {
      retryPlaybackRef.current?.();
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
    };
  }, [setPlayerState]);

  // التحكم بالصوت
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Media Session API
  useEffect(() => {
    if (!currentStation || !('mediaSession' in navigator)) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentStation.name,
      artist: currentStation.country || 'سكينة',
      album: currentStation.category || 'إذاعات إسلامية',
      artwork: currentStation.logo
        ? [{ src: currentStation.logo, sizes: '512x512', type: 'image/png' }]
        : [],
    });

    navigator.mediaSession.setActionHandler('play', () => {
      usePlayerStore.getState().play();
      audioRef.current?.play();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      usePlayerStore.getState().pause();
      audioRef.current?.pause();
    });
    navigator.mediaSession.setActionHandler('stop', () => {
      usePlayerStore.getState().stop();
      audioRef.current?.pause();
    });
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      usePlayerStore.getState().previousStation();
    });
    navigator.mediaSession.setActionHandler('nexttrack', () => {
      usePlayerStore.getState().nextStation();
    });
  }, [currentStation]);

  // مراقبة الاتصال بالشبكة
  useEffect(() => {
    const setConnectionStatus = usePlayerStore.getState().setConnectionStatus;

    const handleOnline = () => setConnectionStatus('online');
    const handleOffline = () => setConnectionStatus('offline');

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return <>{children}</>;
}
