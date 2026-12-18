"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudRain, Heart } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const COMPLIMENTS = [
  "Your smile genuinely changes the mood of the room.",
  "You have the kindest way of remembering little things.",
  "Your laugh is impossible not to smile along with.",
  "You carry grace even when you don't realize it.",
  "You make people feel genuinely heard.",
  "Your taste in small aesthetics is unmatched.",
  "You are braver than you give yourself credit for.",
  "You turn ordinary evenings into favorite memories.",
  "Your warmth feels like golden hour.",
  "You are effortlessly one of a kind, Vaishnavi.",
];

// Three generous, non-overlapping columns so slips never collide
const LANES = [4, 36, 67];

export function ComplimentRainSection() {
  const [breezeSeed, setBreezeSeed] = useState(0);
  const [caught, setCaught] = useState<string[]>([]);

  const uncaught = COMPLIMENTS.filter((c) => !caught.includes(c));
  // Keep at most 3 well-spaced slips active in the chamber at once (one per lane)
  const visibleSlips = uncaught.slice(0, 3);

  const catchCompliment = (text: string) => {
    setCaught((prev) => (prev.includes(text) ? prev : [...prev, text]));
  };

  const resetShower = () => {
    setCaught([]);
    setBreezeSeed((s) => s + 1);
  };

  return (
    <section
      id="compliment-rain"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <CurtainReveal className="max-w-xl">
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
              Compliment <span className="heading-baby-pink">Rain</span>
            </h2>
          </CurtainReveal>

          <button
            type="button"
            onClick={resetShower}
            className="atelier-btn-ghost self-start md:self-auto inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.18em] uppercase cursor-pointer"
          >
            <CloudRain className="w-3.5 h-3.5 text-accent" />
            <span>Fresh shower</span>
          </button>
        </div>

        {/* Clean, zero-overlap compliment rain chamber (1 slip per lane) */}
        <div className="atelier-card relative h-[360px] sm:h-[400px] rounded-3xl overflow-hidden bg-[#120910] flex items-center justify-center">
          <AnimatePresence>
            {visibleSlips.map((text, idx) => {
              const lane = LANES[(idx + breezeSeed) % LANES.length];
              const duration = 14 + idx * 2.5;
              const delay = idx * 2.2;

              return (
                <motion.button
                  key={`${breezeSeed}-${text}`}
                  type="button"
                  onClick={() => catchCompliment(text)}
                  initial={{ y: -70, opacity: 0 }}
                  animate={{
                    y: ["-15%", "112%"],
                    opacity: [0, 1, 1, 1, 0],
                  }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.25 } }}
                  transition={{
                    duration,
                    delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ left: `${lane}%` }}
                  className="absolute top-0 w-[29%] min-w-[200px] max-w-[260px] rounded-2xl bg-[#271522] border border-accent/60 hover:bg-accent hover:text-bg-0 px-4 py-3 text-left text-sm sm:text-[15px] font-medium leading-snug text-[#fff8f6] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-colors cursor-pointer"
                >
                  {text}
                </motion.button>
              );
            })}
          </AnimatePresence>

          {uncaught.length === 0 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="font-hand font-bold text-3xl text-accent text-center px-6"
            >
              You caught every single one, Vaishnavi.
            </motion.p>
          )}
        </div>

        {caught.length > 0 && (
          <div className="mt-8">
            <p className="tabular-nums text-xs tracking-[0.2em] uppercase text-fg/65 mb-3.5 flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-accent" />
              <span>
                Caught ({caught.length} / {COMPLIMENTS.length})
              </span>
            </p>
            <div className="flex flex-wrap gap-3">
              {caught.map((item) => (
                <motion.span
                  key={item}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-block rounded-full bg-[#241420] border border-accent/40 px-5 py-2.5 text-base font-medium text-[#fff8f6]"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
