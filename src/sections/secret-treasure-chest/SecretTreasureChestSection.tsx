"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Lock } from "lucide-react";
import { birthdayConfig } from "@/data/birthdayConfig";
import {
  CurtainReveal,
  EDITORIAL_EASE,
  FoilTiltSurface,
} from "@/components/MotionPrimitives";

export function SecretTreasureChestSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="treasure-chest"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-1 border-b border-white/10 flex flex-col items-center justify-center gap-8 overflow-hidden"
    >
      {/* Dynamic warm glow that blooms when the chest opens */}
      <motion.div
        animate={{
          opacity: isOpen ? 0.45 : 0.16,
          scale: isOpen ? 1.15 : 0.92,
        }}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#f3c88c]/45 blur-[140px]"
      />

      {/* Top centered title */}
      <CurtainReveal className="relative z-10 text-center">
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
          The Secret <span className="heading-baby-pink">Treasure Chest</span>
        </h2>
      </CurtainReveal>

      {/* Dedicated centered Photorealistic Treasure Chest stage with 3D tilt */}
      <FoilTiltSurface className="relative z-10 w-full max-w-[600px]">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close treasure chest" : "Unlock treasure chest"}
          className="group relative block w-full aspect-[16/10] cursor-pointer focus:outline-none overflow-hidden rounded-3xl"
          style={{
            maskImage:
              "radial-gradient(ellipse 86% 84% at 50% 50%, #000 58%, transparent 100%)",
          }}
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="chest-closed-img"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="w-full h-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/treasure-chest-closed.jpg"
                  alt="Antique walnut and brass treasure chest closed"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
            ) : (
              <motion.div
                key="chest-open-img"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="w-full h-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/treasure-chest-open.jpg"
                  alt="Antique walnut and brass treasure chest open with warm golden light"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </FoilTiltSurface>

      {/* Action button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="atelier-btn relative z-10 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
      >
        {isOpen ? (
          <>
            <Lock className="w-3.5 h-3.5" />
            <span>Close chest</span>
          </>
        ) : (
          <>
            <KeyRound className="w-3.5 h-3.5" />
            <span>Unlock chest</span>
          </>
        )}
      </button>

      {/* Treasures expand cleanly below in normal flow */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl mt-2"
          >
            {birthdayConfig.keepsake.notes.map((note) => (
              <article key={note.id} className="atelier-card rounded-xl p-5">
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent">
                  {note.tag}
                </span>
                <h3 className="mt-1.5 font-hand font-bold text-2xl text-fg">
                  {note.title}
                </h3>
                <p className="mt-1.5 text-sm text-fg/72 font-normal leading-relaxed">
                  {note.message}
                </p>
              </article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
