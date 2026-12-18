"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen, RotateCcw } from "lucide-react";
import { birthdayConfig } from "@/data/birthdayConfig";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

export function LetterFromFutureSection() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="future-letter"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <CurtainReveal className="text-center max-w-xl mb-14">
          <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-fg leading-[1.06] tracking-[-0.04em]">
            A Letter <span className="heading-baby-pink">from Your Future</span>
          </h2>
          <p className="mt-3 text-xs tracking-[0.2em] uppercase text-accent">
            {birthdayConfig.letter.heading}
          </p>
        </CurtainReveal>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="future-sealed"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="w-full max-w-xl flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsOpened(true)}
                className="atelier-card group relative w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer focus:outline-none"
              >
                <svg
                  viewBox="0 0 640 400"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <polygon points="0,400 320,185 640,400" fill="#18141c" stroke="rgba(255,255,255,0.08)" strokeWidth="1.2" />
                  <polygon points="0,0 265,205 0,400" fill="#141118" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <polygon points="640,0 375,205 640,400" fill="#141118" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <polygon points="0,0 320,235 640,0" fill="#1d1822" stroke="rgba(240,166,184,0.22)" strokeWidth="1.2" />
                </svg>

                <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full bg-accent text-bg-0 shadow-[0_0_32px_rgba(240,166,184,0.45)] flex items-center justify-center border-2 border-white/30">
                  <span className="font-serif italic text-3xl font-semibold">
                    {birthdayConfig.recipient.monogram}
                  </span>
                </div>

                <span className="absolute bottom-5 left-7 font-hand text-2xl text-fg/75 z-10">
                  To {birthdayConfig.recipient.name}, From Future You
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpened(true)}
                className="atelier-btn-ghost mt-8 inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs tracking-[0.18em] uppercase cursor-pointer"
              >
                <MailOpen className="w-4 h-4 text-accent" />
                <span>{birthdayConfig.letter.envelopePrompt}</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="future-unfolded"
              initial={{ opacity: 0, clipPath: "inset(10% 0% 10% 0%)", y: 20 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="atelier-card relative w-full max-w-2xl rounded-2xl px-7 py-10 sm:px-14 sm:py-16"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-9">
                <span className="text-[11px] tracking-[0.22em] uppercase text-accent">
                  Postmarked 29 December · Future Edition
                </span>
                <span className="font-serif italic text-lg text-fg/50">
                  {birthdayConfig.recipient.monogram}
                </span>
              </div>

              <p className="font-serif italic text-3xl text-fg mb-7">
                {birthdayConfig.letter.salutation}
              </p>

              <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.85] text-fg/75 font-light">
                {birthdayConfig.letter.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-11 pt-7 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <p className="text-sm text-fg/50 font-light">
                    {birthdayConfig.letter.closing}
                  </p>
                  <p className="mt-1 font-hand text-4xl text-accent">
                    {birthdayConfig.letter.signature}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-fg/50 hover:text-accent transition-colors self-start sm:self-end cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Fold letter</span>
                </button>
              </div>

              <p className="mt-8 text-sm italic font-serif text-accent/85">
                {birthdayConfig.letter.postscript}
              </p>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
