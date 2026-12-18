"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { CurtainReveal } from "@/components/MotionPrimitives";
import { SOUNDTRACK_STATE_EVENT } from "@/components/BackgroundMusicPlayer";

const TRACKS = [
  {
    id: "ek-baat-bolu",
    title: "Ek Baat Bolu",
    note: "Written for the playful late-night talks and the quiet promise to never leave.",
    src: "/audio/ek-baat-bolu.mp3",
  },
  {
    id: "mera-dil-tere-naam",
    title: "Mera Dil Tere Naam",
    note: "Written for every morning, every evening, and the smile that changes everything.",
    src: "/audio/mera-dil-tere-naam.mp3",
  },
  {
    id: "teri-aadat",
    title: "Teri Aadat",
    note: "Written for the quiet hours when every dream somehow leads back to you.",
    src: "/audio/teri-aadat.mp3",
  },
  {
    id: "for-vaishnavi",
    title: "For You, Always",
    note: "One more song written straight from the heart for your 19th birthday.",
    src: "/audio/for-vaishnavi.mp3",
  },
];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function OurLittleSoundtrackSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const active = TRACKS[activeIdx];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      if (activeIdx < TRACKS.length - 1) {
        setActiveIdx(activeIdx + 1);
        setCurrentTime(0);
      } else {
        // Auto-stop cleanly after all three songs finish
        audio.pause();
        audio.currentTime = 0;
        setCurrentTime(0);
        setIsPlaying(false);
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [activeIdx]);

  // Sync track source changes with playback state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  // Notify global background music whenever the music gallery plays or pauses
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent(SOUNDTRACK_STATE_EVENT, { detail: { playing: isPlaying } })
    );
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      window.dispatchEvent(
        new CustomEvent(SOUNDTRACK_STATE_EVENT, { detail: { playing: false } })
      );
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const selectTrack = (idx: number) => {
    setActiveIdx(idx);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setActiveIdx((idx) => (idx - 1 + TRACKS.length) % TRACKS.length);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    setActiveIdx((idx) => (idx + 1) % TRACKS.length);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audio) {
      audio.currentTime = nextTime;
    }
  };

  return (
    <section
      id="soundtrack"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-0 border-b border-white/10 flex flex-col items-center justify-center gap-8 overflow-hidden"
    >
      <audio ref={audioRef} src={active.src} preload="metadata" />

      {/* Top centered title */}
      <CurtainReveal className="relative z-10 text-center">
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
          Songs I Wrote <span className="heading-baby-pink">For You</span>
        </h2>
      </CurtainReveal>

      {/* Dedicated centered Photorealistic Vinyl stage */}
      <div className="relative z-10 flex items-center justify-center my-2">
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={
            isPlaying
              ? { duration: 10, repeat: Infinity, ease: "linear" }
              : { duration: 0.8 }
          }
          className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_70px_rgba(245,169,188,0.18)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/vinyl-record.jpg"
            alt="Photorealistic black vinyl record"
            className="w-full h-full object-cover scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="font-hand font-bold text-bg-0 text-xl">V</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom floating audio player & track switcher */}
      <div className="relative z-10 w-full max-w-xl flex flex-col items-center gap-5">
        <div className="atelier-card w-full rounded-2xl px-6 py-6 text-center backdrop-blur-xl bg-[#160d14]/88">
          <p className="font-hand font-bold text-3xl text-fg">{active.title}</p>
          <p className="mt-1.5 text-sm text-fg/72 font-normal">{active.note}</p>

          {/* Scrubbable progress bar */}
          <div className="mt-5 flex items-center gap-3">
            <span className="tabular-nums text-[11px] text-fg/55 w-9 text-right">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration || 1)}
              onChange={handleSeek}
              aria-label="Seek audio position"
              className="flex-1 accent-[#f5a9bc] h-1.5 bg-white/15 rounded-full cursor-pointer"
            />
            <span className="tabular-nums text-[11px] text-fg/55 w-9 text-left">
              {formatTime(duration)}
            </span>
          </div>

          {/* Transport controls */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous song"
              className="atelier-btn-ghost w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="atelier-btn inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              <span>{isPlaying ? "Pause" : "Play song"}</span>
            </button>

            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next song"
              className="atelier-btn-ghost w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {TRACKS.map((track, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(idx)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-accent text-bg-0 border-accent font-semibold"
                    : "bg-bg-0/65 border-white/15 text-fg/70 hover:border-accent/50"
                }`}
              >
                {isCurrent && isPlaying && (
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                )}
                <span>{track.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
