import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { LOFI_AUDIO_CONFIG } from '../utils/lofiAudio';

const AtmosphereContext = createContext(null);

export function AtmosphereProvider({ children }) {
  const [lightsOn, setLightsOn] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('lights') === '1') return true;
    }
    return false;
  });

  const [isLofiPlaying, setIsLofiPlaying] = useState(false);
  const userManuallyPausedRef = useRef(false);
  const audioRef = useRef(null);

  // Initialize and manage the single HTML Audio instance
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const audio = new Audio();
    audio.src = LOFI_AUDIO_CONFIG.src;
    audio.loop = LOFI_AUDIO_CONFIG.loop;
    audio.volume = LOFI_AUDIO_CONFIG.defaultVolume; // 28% volume
    audio.preload = 'auto';

    // Synchronize React state with actual browser audio playback state
    const handlePlay = () => setIsLofiPlaying(true);
    const handlePause = () => setIsLofiPlaying(false);
    const handleEnded = () => setIsLofiPlaying(false);

    // Graceful error & fallback handling
    const handleError = (e) => {
      console.warn('Lo-Fi audio playback error on source:', audio.src, e);
      if (audio.src && !audio.src.endsWith(LOFI_AUDIO_CONFIG.fallbackSrc) && LOFI_AUDIO_CONFIG.fallbackSrc) {
        audio.src = LOFI_AUDIO_CONFIG.fallbackSrc;
        audio.load();
      } else {
        setIsLofiPlaying(false);
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  // Safe play helper handling autoplay restrictions gracefully
  const playAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Browser autoplay restriction or interruption handled gracefully
          console.warn('Lo-Fi playback interrupted or prevented:', err?.message || err);
        });
      }
    } catch (err) {
      console.warn('Lo-Fi play invocation failed:', err);
    }
  }, []);

  // Safe pause helper
  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.pause();
    } catch (err) {
      /* ignore */
    }
  }, []);

  // Toggle switch handler (lights on/off)
  const toggle = useCallback(() => {
    setLightsOn((prev) => {
      const next = !prev;
      if (next) {
        // Turning lights ON: automatically resume/start music if not explicitly paused by user
        if (!userManuallyPausedRef.current) {
          playAudio();
        }
      } else {
        // Turning lights OFF / dimming: pause music
        pauseAudio();
      }
      return next;
    });
  }, [playAudio, pauseAudio]);

  // Direct turn on lights with music (initiates within click gesture)
  const turnOnLights = useCallback(() => {
    setLightsOn(true);
    if (!userManuallyPausedRef.current) {
      playAudio();
    }
  }, [playAudio]);

  // Direct turn off lights
  const turnOffLights = useCallback(() => {
    setLightsOn(false);
    pauseAudio();
  }, [pauseAudio]);

  // Independent manual Lo-Fi music toggle via banner player button
  const toggleLofi = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userManuallyPausedRef.current = false;
      playAudio();
    } else {
      userManuallyPausedRef.current = true;
      pauseAudio();
    }
  }, [playAudio, pauseAudio]);

  // Sync body class for CSS transitions
  useEffect(() => {
    if (lightsOn) {
      document.body.classList.add('lights-on');
    } else {
      document.body.classList.remove('lights-on');
    }
  }, [lightsOn]);

  return (
    <AtmosphereContext.Provider
      value={{
        lightsOn,
        toggle,
        turnOnLights,
        turnOffLights,
        isLofiPlaying,
        toggleLofi,
      }}
    >
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere() {
  const ctx = useContext(AtmosphereContext);
  if (!ctx) throw new Error('useAtmosphere must be used inside AtmosphereProvider');
  return ctx;
}
