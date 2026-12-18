"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart } from "lucide-react";
import {
  CurtainReveal,
  EDITORIAL_EASE,
  SculptedEclipseGlow,
} from "@/components/MotionPrimitives";

export function TheLastGiftSection() {
  const [unwrapped, setUnwrapped] = useState(false);

  return (
    <section
      id="last-gift"
      className="relative w-full min-h-[100svh] py-28 px-6 md:px-12 bg-bg-0 text-fg flex flex-col justify-center overflow-hidden border-b border-white/10"
    >
      {/* Strongest sculpted eclipse glow on the page */}
      <SculptedEclipseGlow intensity="finale" />

      <div className="relative z-10 max-w-3xl mx-auto my-auto text-center flex flex-col items-center">
        <CurtainReveal>
          <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-fg leading-[1.06] tracking-[-0.04em]">
            The <span className="heading-baby-pink">Last Gift</span>
          </h2>
        </CurtainReveal>

        <div className="mt-12 w-full">
          <AnimatePresence mode="wait">
            {!unwrapped ? (
              <motion.div
                key="wrapped"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setUnwrapped(true)}
                  className="atelier-card group relative w-48 h-48 rounded-3xl flex flex-col items-center justify-center gap-3 overflow-hidden cursor-pointer focus:outline-none !border-accent/45"
                >
                  <span className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-accent/15 transition-colors duration-300 group-hover:bg-accent/28" />
                  <span className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-accent/15 transition-colors duration-300 group-hover:bg-accent/28" />

                  <Gift className="relative z-10 w-10 h-10 text-accent" />
                  <span className="relative z-10 text-[10px] tracking-[0.24em] uppercase text-accent">
                    Unwrap
                  </span>
                </button>
                <p className="mt-6 text-sm text-fg/60 font-light">
                  Tap when you are ready for the final note.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="unwrapped"
                initial={{
                  opacity: 0,
                  clipPath: "inset(14% 6% 14% 6% round 24px)",
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0% round 24px)",
                  scale: 1,
                }}
                transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
                className="atelier-card rounded-3xl p-8 sm:p-14 !border-accent/40"
              >
                <Heart className="w-6 h-6 text-accent mx-auto mb-6" />
                <p className="font-serif italic text-3xl sm:text-4xl text-accent leading-snug">
                  The last gift isn&apos;t something that fits inside a box — it is my whole heart cheering for you.
                </p>
                <p className="mt-6 text-base sm:text-[17px] leading-[1.85] text-fg/80 font-light max-w-xl mx-auto">
                  No matter how fast the years move or how many seasons change, you will always be cherished in the softest, steadier, truest way. Thank you for being you, Vaishnavi — today, every 29 December, and every quiet day in between.
                </p>
                <p className="mt-8 font-hand text-4xl text-fg">
                  With all my love, Happy 19th Birthday Princess.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
