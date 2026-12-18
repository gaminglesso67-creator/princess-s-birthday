"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Wind } from "lucide-react";
import { birthdayConfig } from "@/data/birthdayConfig";
import { BirthdayCakeCanvas } from "./BirthdayCakeCanvas";
import { GoldConfettiCanvas } from "./GoldConfettiCanvas";
import { playCandleBlowSound } from "@/lib/soundEffects";

export function CandleWishSection() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confettiCount, setConfettiCount] = useState(0);

  const handleToggleCandles = () => {
    if (candlesLit) {
      playCandleBlowSound();
      setCandlesLit(false);
      setConfettiCount((c) => c + 1);
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <section
      id="candle-wish"
      className="relative min-h-[100svh] w-full bg-night text-night-ink py-24 px-6 md:px-12 flex flex-col items-center justify-center gap-6 overflow-hidden border-b border-white/10"
    >
      {/* Full-screen warm candlelight aura */}
      <motion.div
        animate={{ opacity: candlesLit ? 0.42 : 0.12, scale: candlesLit ? 1 : 0.92 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] rounded-full bg-[#e39d49] blur-[165px]"
      />

      <GoldConfettiCanvas triggerKey={confettiCount} />

      {/* Top centered title — dedicated flow slot */}
      <div className="relative z-10 text-center max-w-xl">
        <AnimatePresence mode="wait">
          {candlesLit ? (
            <motion.h2
              key="lit-copy"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.04em] text-fg"
            >
              {birthdayConfig.wish.heading}
            </motion.h2>
          ) : (
            <motion.div
              key="celebration-copy"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55 }}
            >
              <h2 className="font-hand font-bold text-5xl sm:text-6xl text-accent">
                {birthdayConfig.wish.celebrationHeading}
              </h2>
              <p className="mt-2 font-hand font-bold text-2xl text-fg/85">
                {birthdayConfig.wish.celebrationMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dedicated centered 3D Cake stage — never overlaps title or button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[560px] h-[340px] sm:h-[420px] flex items-center justify-center"
      >
        <BirthdayCakeCanvas
          candlesLit={candlesLit}
          candleCount={birthdayConfig.wish.candleCount}
          onCakeClick={handleToggleCandles}
        />
      </motion.div>

      {/* Bottom single action button */}
      <div className="relative z-10">
        <button
          type="button"
          onClick={handleToggleCandles}
          className="atelier-btn inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold cursor-pointer"
        >
          {candlesLit ? (
            <>
              <Wind className="w-4 h-4" />
              <span>{birthdayConfig.wish.buttonLabel}</span>
            </>
          ) : (
            <>
              <Flame className="w-4 h-4" />
              <span>{birthdayConfig.wish.relightLabel}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
