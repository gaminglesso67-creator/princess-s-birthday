"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const PLANETS = [
  {
    id: "laughter",
    name: "Planet of Inside Jokes",
    orbit: 78,
    size: 16,
    color: "#f5a9bc",
    duration: "24s",
    note: "A whole gravity field of jokes nobody else would ever understand, yet they still make us laugh on the spot.",
  },
  {
    id: "midnight",
    name: "Moon of Late-Night Talks",
    orbit: 118,
    size: 20,
    color: "#f3c88c",
    duration: "34s",
    note: "Where five-minute catch-ups turn into two-hour conversations about dreams and everything in between.",
  },
  {
    id: "sakura",
    name: "The Sakura Nebula",
    orbit: 158,
    size: 18,
    color: "#f7c2cf",
    duration: "44s",
    note: "Soft petals, warm calm, and the unmistakable gentle aura you carry everywhere you go.",
  },
  {
    id: "adventures",
    name: "Horizon Star",
    orbit: 198,
    size: 22,
    color: "#b7c9d4",
    duration: "56s",
    note: "All the trips, sunsets, and spontaneous plans still waiting for us in the years ahead.",
  },
];

export function OurLittleUniverseSection() {
  const [selected, setSelected] = useState(PLANETS[0]);

  return (
    <section
      id="little-universe"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-1 text-fg border-b border-white/10 flex flex-col items-center justify-between gap-8 overflow-hidden"
    >
      {/* Top centered title — dedicated flow slot, never overlapped */}
      <CurtainReveal className="relative z-10 text-center">
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
          Our Little <span className="heading-baby-pink">Universe</span>
        </h2>
      </CurtainReveal>

      {/* Dedicated middle stage for the 3D-tilted solar system */}
      <div
        style={{ perspective: 1000 }}
        className="relative z-10 w-full flex-1 min-h-[340px] sm:min-h-[420px] flex items-center justify-center"
      >
        <div
          style={{ transform: "rotateX(26deg)", transformStyle: "preserve-3d" }}
          className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] flex items-center justify-center scale-[0.82] sm:scale-100"
        >
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-16 h-16 rounded-full bg-[#f3c88c] shadow-[0_0_60px_rgba(243,200,140,0.55)] flex items-center justify-center"
          >
            <span className="font-hand font-bold text-bg-0 text-2xl">V</span>
          </motion.div>

          {PLANETS.map((planet) => {
            const isSelected = selected.id === planet.id;
            return (
              <div
                key={planet.id}
                style={
                  {
                    width: planet.orbit * 2,
                    height: planet.orbit * 2,
                    "--orbit-duration": planet.duration,
                  } as CSSProperties
                }
                className={`animate-orbit absolute rounded-full border transition-colors duration-300 pointer-events-none ${
                  isSelected ? "border-accent/65" : "border-white/12"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelected(planet)}
                  style={{
                    left: "50%",
                    top: 0,
                    width: planet.size + 12,
                    height: planet.size + 12,
                    backgroundColor: planet.color,
                  }}
                  aria-label={planet.name}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition-transform duration-200 hover:scale-125 ${
                    isSelected
                      ? "ring-4 ring-accent/50 shadow-[0_0_26px_rgba(245,169,188,0.85)]"
                      : "shadow-[0_4px_14px_rgba(0,0,0,0.55)]"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom floating glass note & planet pills */}
      <div className="relative z-10 w-full max-w-xl flex flex-col items-center gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="atelier-card w-full rounded-2xl px-6 py-5 text-center backdrop-blur-xl bg-[#160d14]/85"
          >
            <p className="text-xs tracking-[0.18em] uppercase text-accent">
              {selected.name}
            </p>
            <p className="mt-2 text-sm sm:text-base text-fg/80 font-normal leading-relaxed">
              {selected.note}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap justify-center gap-2">
          {PLANETS.map((planet) => {
            const isSelected = selected.id === planet.id;
            return (
              <button
                key={planet.id}
                type="button"
                onClick={() => setSelected(planet)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-accent text-bg-0 border-accent font-semibold"
                    : "bg-bg-0/60 border-white/15 text-fg/70 hover:border-accent/50"
                }`}
              >
                {planet.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
