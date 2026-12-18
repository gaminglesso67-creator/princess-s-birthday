"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const HANDWRITTEN_LINES = [
  "Dear Vaishnavi,",
  "If I could hand you a real piece of paper right now,",
  "my handwriting would probably be a little messy,",
  "and there would be a tiny doodle in the corner.",
  "So here is the digital version instead —",
  "just to tell you how grateful I am for your warmth,",
  "your laugh, your kindness, and every small moment",
  "that has felt brighter simply because you were in it.",
  "Happy 29 December, Princess. Keep shining softly.",
  "— Always cheering for you",
];

export function DigitalHandwrittenNoteSection() {
  const [replayKey, setReplayKey] = useState(0);
  const paperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(paperRef, { once: true, amount: 0.1 });

  return (
    <section
      id="handwritten-note"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-3xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            A Digital <span className="heading-baby-pink">Handwritten Note</span>
          </h2>
        </CurtainReveal>

        <div
          ref={paperRef}
          key={replayKey}
          className="atelier-card relative rounded-2xl px-7 py-10 sm:px-14 sm:py-14 bg-[#1d111a]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(transparent, transparent 43px, rgba(255,224,232,0.08) 44px)",
          }}
        >
          <div className="pointer-events-none hidden sm:block absolute top-0 bottom-0 left-11 w-[1px] bg-accent/30" />

          <div className="space-y-3.5 sm:pl-4">
            {HANDWRITTEN_LINES.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                animate={
                  isInView || replayKey > 0
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0.15, x: 0 }
                }
                transition={{
                  duration: 0.55,
                  delay: idx * 0.14,
                  ease: EDITORIAL_EASE,
                }}
                className={`font-hand font-bold text-xl sm:text-2xl leading-[1.55] ${
                  idx === 0 || idx === HANDWRITTEN_LINES.length - 1
                    ? "text-accent"
                    : "text-[#fff8f6]"
                }`}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 pt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-fg/60 hover:text-accent transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Watch it write again</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
