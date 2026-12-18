"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const UNSENT_PAGES = [
  {
    date: "Draft · Late October",
    heading: "Almost sent this at 11:42 PM",
    text: "I saw something small today that immediately reminded me of you and realized how often that happens now. Half my favorite thoughts somehow end with your name.",
    marginNote: "typed, deleted, kept in my pocket",
  },
  {
    date: "Draft · A Rainy Tuesday",
    heading: "The quiet gratitude",
    text: "You probably never realize how much calmer a chaotic week becomes just after talking to you for ten minutes. Thank you for being that kind of peace.",
    marginNote: "meant every single word",
  },
  {
    date: "Draft · Early December",
    heading: "Counting down to 29 December",
    text: "I started planning little ways to make your birthday feel special weeks ago because people who give as much warmth as you do deserve an entire day built around their smile.",
    marginNote: "finally unsent no more",
  },
  {
    date: "Draft · Midnight",
    heading: "Just in case I forget to say it out loud",
    text: "I am genuinely grateful our paths crossed in this lifetime, Vaishnavi. You make the world noticeably softer and brighter simply by being in it.",
    marginNote: "kept for today",
  },
];

export function UnsentPagesSection() {
  const [page, setPage] = useState(0);
  const current = UNSENT_PAGES[page];

  const prev = () =>
    setPage((p) => (p - 1 + UNSENT_PAGES.length) % UNSENT_PAGES.length);
  const next = () => setPage((p) => (p + 1) % UNSENT_PAGES.length);

  return (
    <section
      id="unsent-pages"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            The <span className="heading-baby-pink">Unsent Pages</span>
          </h2>
        </CurtainReveal>

        <div style={{ perspective: 1200 }} className="relative max-w-2xl mx-auto">
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-surface/50 border border-white/[0.06]" />
          <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl bg-surface/75 border border-white/[0.08]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, rotateY: -10, x: 16 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 10, x: -16 }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              className="atelier-card relative rounded-2xl p-8 sm:p-12 min-h-[320px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-fg/45 mb-6 tabular-nums">
                  <span>{current.date}</span>
                  <span>
                    Page {page + 1} / {UNSENT_PAGES.length}
                  </span>
                </div>

                <h3 className="font-serif italic text-3xl text-fg mb-5">
                  {current.heading}
                </h3>

                <p className="text-[17px] leading-[1.85] text-fg/75 font-light">
                  {current.text}
                </p>
              </div>

              <div className="mt-10 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="font-hand text-2xl text-accent">
                  — {current.marginNote}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous unsent page"
                    className="atelier-btn-ghost w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next unsent page"
                    className="atelier-btn-ghost w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
