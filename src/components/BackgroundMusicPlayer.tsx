"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const TARGET_VOLUME = 0.28; // 28% — gentle background ambiance (25-30%)

export const SOUNDTRACK_STATE_EVENT = "soundtrack:state";

export interface SoundtrackStateDetail {
  playing: boolean;
}

export function BackgroundMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const [isPausedByGallery, setIsPausedByGallery] = useState(false);

  const mutedByUserRef = useRef(false);
  const pausedByGalleryRef = useRef(false);

  useEffect(() => {
    mutedByUserRef.current = isMutedByUser;
  }, [isMutedByUser]);

  useEffect(() => {
    pausedByGalleryRef.current = isPausedByGallery;
  }, [isPausedByGallery]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = TARGET_VOLUME;
    audio.loop = true;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const tryStart = () => {
      if (mutedByUserRef.current || pausedByGalleryRef.current) return;
      audio.volume = TARGET_VOLUME;
      void audio.play().catch(() => {
        // Autoplay blocked by browser until first user gesture
      });
    };

    // Attempt immediate autoplay on load
    tryStart();

    // Fallback: start immediately on the first user gesture anywhere on the page
    const onFirstGesture = () => {
      if (!audio.paused || mutedByUserRef.current || pausedByGalleryRef.current) {
        cleanupGestureListeners();
        return;
      }
      audio.volume = TARGET_VOLUME;
      void audio
        .play()
        .then(() => {
          cleanupGestureListeners();
        })
        .catch(() => {
          // Keep listeners active if gesture wasn't accepted
        });
    };

    const cleanupGestureListeners = () => {
      window.removeEventListener("pointerdown", onFirstGesture, true);
      window.removeEventListener("keydown", onFirstGesture, true);
      window.removeEventListener("touchstart", onFirstGesture, true);
    };

    window.addEventListener("pointerdown", onFirstGesture, true);
    window.addEventListener("keydown", onFirstGesture, true);
    window.addEventListener("touchstart", onFirstGesture, true);

    // Pause BGM when the music gallery plays; resume when it pauses or stops
    const onSoundtrackState = (e: Event) => {
      const detail = (e as CustomEvent<SoundtrackStateDetail>).detail;
      const galleryPlaying = Boolean(detail?.playing);
      pausedByGalleryRef.current = galleryPlaying;
      setIsPausedByGallery(galleryPlaying);

      if (galleryPlaying) {
        if (!audio.paused) {
          audio.pause();
        }
      } else if (!mutedByUserRef.current) {
        audio.volume = TARGET_VOLUME;
        void audio.play().catch(() => {
          // Will resume on next gesture if needed
        });
      }
    };

    window.addEventListener(SOUNDTRACK_STATE_EVENT, onSoundtrackState);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      cleanupGestureListeners();
      window.removeEventListener(SOUNDTRACK_STATE_EVENT, onSoundtrackState);
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMutedByUser || !isPlaying) {
      mutedByUserRef.current = false;
      setIsMutedByUser(false);
      if (!pausedByGalleryRef.current) {
        audio.volume = TARGET_VOLUME;
        void audio.play().catch(() => {});
      }
    } else {
      mutedByUserRef.current = true;
      setIsMutedByUser(true);
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/ambient-bgm.mp3"
        loop
        preload="auto"
        playsInline
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-label={
          isMutedByUser
            ? "Unmute background music"
            : isPausedByGallery
              ? "Background music paused while gallery song plays"
              : "Mute background music"
        }
        title={
          isPausedByGallery
            ? "Paused while gallery plays"
            : isMutedByUser
              ? "Turn on background music"
              : "Mute background music"
        }
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#160d14]/82 px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-fg/80 backdrop-blur-xl transition-colors hover:border-accent/55 hover:text-fg cursor-pointer shadow-[0_8px_28px_rgba(0,0,0,0.4)]"
      >
        {isMutedByUser || (!isPlaying && !isPausedByGallery) ? (
          <VolumeX className="w-3.5 h-3.5 text-fg/55" />
        ) : (
          <Volume2
            className={`w-3.5 h-3.5 ${
              isPausedByGallery ? "text-fg/45" : "text-accent"
            }`}
          />
        )}
        <span className="hidden sm:inline">
          {isPausedByGallery ? "Gallery" : isMutedByUser ? "Muted" : "Music"}
        </span>
      </button>
    </>
  );
}
