import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { ComplimentBoxSection } from './components/ComplimentBoxSection';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { FinaleSection } from './components/FinaleSection';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MusicController } from './components/MusicController';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { AUDIO_FALLBACK_SRC, AUDIO_PRIMARY_SRC } from './data/keepsakeData';

const TARGET_VOLUME = 0.72;
const FADE_DURATION_MS = 1800;

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showEnvelopeOverlay, setShowEnvelopeOverlay] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const fallbackAttemptedRef = useRef(false);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (
      audio: HTMLAudioElement,
      target: number,
      durationMs: number = FADE_DURATION_MS,
      onComplete?: () => void
    ) => {
      clearFadeTimer();
      const steps = 20;
      const stepTime = Math.max(16, Math.round(durationMs / steps));
      const startVolume = audio.volume;
      const delta = (target - startVolume) / steps;
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const nextVol = Math.min(1, Math.max(0, startVolume + delta * currentStep));
        try {
          audio.volume = nextVol;
        } catch {
          // Ignore volume lock on restricted mobile devices (e.g. iOS Safari)
        }
        if (currentStep >= steps) {
          clearFadeTimer();
          if (onComplete) onComplete();
        }
      }, stepTime);
    },
    [clearFadeTimer]
  );

  const startMusicWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.loop = true;
      audio.volume = 0.02;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setAudioAvailable(true);
            fadeVolumeTo(audio, TARGET_VOLUME, FADE_DURATION_MS);
          })
          .catch(() => {
            // Gracefully handle autoplay blocks or missing audio file
            setIsPlaying(false);
          });
      } else {
        setIsPlaying(true);
        fadeVolumeTo(audio, TARGET_VOLUME, FADE_DURATION_MS);
      }
    } catch {
      setIsPlaying(false);
    }
  }, [fadeVolumeTo]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeVolumeTo(audio, 0, 550, () => {
        try {
          audio.pause();
        } catch {
          // Safe no-op
        }
      });
      setIsPlaying(false);
    } else {
      try {
        audio.volume = 0.05;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              fadeVolumeTo(audio, TARGET_VOLUME, 900);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        } else {
          setIsPlaying(true);
          fadeVolumeTo(audio, TARGET_VOLUME, 900);
        }
      } catch {
        setIsPlaying(false);
      }
    }
  }, [fadeVolumeTo, isPlaying]);

  const handleAudioError = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!fallbackAttemptedRef.current) {
      fallbackAttemptedRef.current = true;
      try {
        audio.src = AUDIO_FALLBACK_SRC;
        audio.load();
      } catch {
        setAudioAvailable(false);
        setIsPlaying(false);
      }
    } else {
      setAudioAvailable(false);
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      clearFadeTimer();
    };
  }, [clearFadeTimer]);

  const handleEnvelopeOpenStart = useCallback(() => {
    setEnvelopeOpen(true);
    startMusicWithFade();
  }, [startMusicWithFade]);

  const handleEnvelopeOpened = useCallback(() => {
    setShowEnvelopeOverlay(false);
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-x-hidden">
      {/* Hidden romantic background audio element */}
      <audio
        ref={audioRef}
        src={AUDIO_PRIMARY_SRC}
        loop
        preload="metadata"
        playsInline
        onError={handleAudioError}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Ambient floating rose petals & champagne gold sparkles */}
      <AmbientBackdrop />

      {/* Floating glassmorphism music controller (visible after envelope opens) */}
      {envelopeOpen && (
        <MusicController
          isPlaying={isPlaying}
          onToggle={toggleMusic}
          audioAvailable={audioAvailable}
        />
      )}

      {/* Main keepsake website */}
      <main
        className={`relative z-10 transition-opacity duration-1000 ${
          envelopeOpen ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden={!envelopeOpen}
      >
        <HeroSection />
        <LoveLetterSection />
        <PhotoGallerySection />
        <ComplimentBoxSection />
        <FinaleSection />
      </main>

      {/* Surprise Wax-Sealed Envelope Entrance */}
      {showEnvelopeOverlay && (
        <EnvelopeReveal
          onOpenStart={handleEnvelopeOpenStart}
          onOpened={handleEnvelopeOpened}
        />
      )}
    </div>
  );
}
