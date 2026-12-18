"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const SCENES = [
  {
    id: "scene-1",
    reel: "REEL I · GOLDEN AFTERNOON",
    title: "The First Impression",
    subtitle:
      "Some people walk into a frame and quietly become the whole film.",
    direction:
      "Warm light catches the edge of the table. Laughter begins softly and fills the room.",
    bg: "#160d12",
  },
  {
    id: "scene-2",
    reel: "REEL II · LATE NIGHT",
    title: "The Quiet Montage",
    subtitle:
      "Inside jokes, shared songs, and hours that felt like minutes.",
    direction:
      "Soft amber lamp light. Rain taps the window as time slows down.",
    bg: "#120c14",
  },
  {
    id: "scene-3",
    reel: "REEL III · 29 DECEMBER",
    title: "The Birthday Feature",
    subtitle:
      "Candlelight reflects in her eyes as the room pauses for one wish.",
    direction:
      "Every kindness she gave away all year returns to her tonight.",
    bg: "#170e10",
  },
  {
    id: "scene-4",
    reel: "REEL IV · TO BE CONTINUED",
    title: "The Sequel Ahead",
    subtitle: "The brightest scenes haven't even been filmed yet.",
    direction:
      "Wide sweeping shot into a brand new year. Sakura petals cross the lens.",
    bg: "#140b11",
  },
];

export function OurStoryFilmSection() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = SCENES[sceneIdx];

  return (
    <section
      id="story-film"
      className="relative min-h-[100svh] w-full bg-[#070406] text-fg border-b border-white/10 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Cinema Letterbox Bar */}
      <div className="relative z-20 h-16 sm:h-20 bg-[#070406] border-b border-white/10 px-6 md:px-12 flex items-center justify-between">
        <span className="font-display text-sm sm:text-base font-medium text-fg/80">
          Our Story as a Film
        </span>
        <span className="text-[10px] tracking-[0.24em] uppercase text-accent">
          {scene.reel}
        </span>
      </div>

      {/* Full-bleed Widescreen Frame */}
      <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] flex items-center justify-center px-6 md:px-12 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.015 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            style={{ backgroundColor: scene.bg }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 sm:px-14"
          >
            <p className="font-serif italic text-3xl sm:text-5xl md:text-6xl text-fg max-w-3xl leading-[1.15]">
              {scene.subtitle}
            </p>
            <p className="mt-6 max-w-lg text-sm sm:text-base text-fg/65 font-light leading-relaxed">
              {scene.direction}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Cinema Letterbox Bar with Scene Selector */}
      <div className="relative z-20 bg-[#070406] border-t border-white/10 px-6 md:px-12 py-5 flex flex-wrap items-center justify-center gap-2.5">
        {SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSceneIdx(idx)}
            className={`px-4 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
              idx === sceneIdx
                ? "bg-accent text-bg-0 border-accent font-semibold"
                : "border-white/15 text-fg/65 hover:border-accent/50 hover:text-fg"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>
    </section>
  );
}
