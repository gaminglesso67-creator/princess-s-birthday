"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Waves, RotateCcw } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

export function MessageInABottleSection() {
  const [uncorked, setUncorked] = useState(false);

  return (
    <section
      id="message-bottle"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-0 border-b border-white/10 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Full-bleed calm midnight waves across the lower viewport */}
      <motion.svg
        animate={{ x: [-18, 18, -18] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-[-4%] w-[108%] h-44 text-accent/20"
        fill="none"
      >
        <path
          d="M0 90 Q180 30 360 90 T720 90 T1080 90 T1440 90"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M0 145 Q200 95 400 145 T800 145 T1200 145 T1440 135"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.65"
        />
      </motion.svg>

      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        <CurtainReveal className="mb-10">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
            Message <span className="heading-baby-pink">in a Bottle</span>
          </h2>
        </CurtainReveal>

        <AnimatePresence mode="wait">
          {!uncorked ? (
            <motion.div
              key="floating-bottle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setUncorked(true)}
                className="group relative cursor-pointer focus:outline-none w-full max-w-xl"
                aria-label="Uncork the message in a bottle"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative overflow-hidden rounded-3xl"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 84% 82% at 50% 50%, #000 58%, transparent 100%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/message-bottle.jpg"
                    alt="Antique glass message in a bottle floating on dark midnight water"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </button>

              <button
                type="button"
                onClick={() => setUncorked(true)}
                className="atelier-btn mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
              >
                <Waves className="w-3.5 h-3.5" />
                <span>Uncork the bottle</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="unrolled-scroll"
              initial={{ opacity: 0, clipPath: "inset(45% 0% 45% 0%)", y: 12 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              exit={{ opacity: 0, clipPath: "inset(45% 0% 45% 0%)" }}
              transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
              className="atelier-card w-full max-w-xl rounded-2xl px-8 py-10 sm:px-12 sm:py-12 text-left"
            >
              <p className="font-serif italic text-2xl sm:text-3xl text-fg leading-snug">
                If I could bottle up one feeling and send it to you whenever the tides get rough, it would be this: you are deeply loved, and you are never alone.
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-fg/72 font-light">
                Wherever this new year carries you, may the wind stay gentle at your back and always lead you to peace, laughter, and warmth.
              </p>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="font-hand text-2xl text-accent">
                  With all my warmth
                </span>
                <button
                  type="button"
                  onClick={() => setUncorked(false)}
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-fg/55 hover:text-accent transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Seal again</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
