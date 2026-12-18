"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";

const ARTICLES = [
  {
    id: "lead",
    kicker: "Front Page Exclusive",
    headline:
      "Warmth Levels Reach Historic Highs as Vaishnavi Turns 19 on 29 December",
    summary:
      "Local sources confirm an unmistakable surge in smiles, cake consumption, and heartfelt wishes across the city since midnight.",
    fullStory:
      "In a rare unanimous agreement across friends, family, and quiet admirers alike, 29 December has officially been declared the warmest day of winter. Witnesses cite Vaishnavi's effortless kindness, razor-sharp humor, and signature golden-hour aura as the leading causes behind the celebration. Experts advise celebrating thoroughly with extra dessert and zero stress.",
  },
  {
    id: "culture",
    kicker: "Arts & Culture",
    headline:
      "Sakura Blossoms Reportedly Blooming Early in Honor of Princess",
    summary:
      "Botanists baffled as delicate pink petals appear in late December solely to match the birthday mood.",
    fullStory:
      "While textbooks insist sakura trees wait for spring, nature clearly made an exception for 29 December. Observers note that wherever Vaishnavi goes, ordinary moments tend to bloom a little earlier and brighter than expected.",
  },
  {
    id: "forecast",
    kicker: "Year-Ahead Forecast",
    headline:
      "100% Chance of Bright Mornings, Bold Dreams & Unhurried Laughter",
    summary:
      "Long-range birthday meteorology predicts an extraordinary twelve months ahead.",
    fullStory:
      "Starting today and extending through the entire coming year, skies are projected to remain generous with serendipity, good coffee, deep conversations, and every gentle miracle Vaishnavi deserves.",
  },
];

export function TheVaishnaviTimesSection() {
  const [reading, setReading] = useState<(typeof ARTICLES)[number] | null>(null);

  return (
    <section
      id="vaishnavi-times"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-b border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
        className="max-w-5xl mx-auto"
      >
        <div className="atelier-card rounded-2xl p-6 sm:p-10 md:p-12">
          <div className="border-b border-white/20 pb-5 text-center">
            <div className="flex flex-wrap items-center justify-between text-[10px] tracking-[0.22em] uppercase text-fg/50 mb-3 gap-2">
              <span>19th Birthday Edition</span>
              <span>29 December</span>
              <span>Price: One Smile</span>
            </div>
            <h2 className="font-serif font-semibold text-4xl sm:text-6xl md:text-7xl tracking-tight text-fg">
              The Vaishnavi Times
            </h2>
            <p className="mt-2 font-serif italic text-sm text-accent/90">
              All the Warmth, Laughter & Celebration Fit to Print
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="lg:col-span-7 lg:pr-8">
              <span className="text-[10px] tracking-[0.22em] uppercase text-accent font-medium">
                {ARTICLES[0].kicker}
              </span>
              <h3 className="mt-2 font-display font-medium text-3xl sm:text-4xl text-fg leading-tight tracking-[-0.03em]">
                {ARTICLES[0].headline}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-fg/70 font-light">
                {ARTICLES[0].summary}
              </p>
              <button
                type="button"
                onClick={() => setReading(ARTICLES[0])}
                className="mt-5 text-xs tracking-[0.2em] uppercase text-accent underline underline-offset-4 hover:text-fg transition-colors cursor-pointer"
              >
                Read full dispatch →
              </button>
            </div>

            <div className="lg:col-span-5 lg:pl-8 pt-6 lg:pt-0 flex flex-col gap-7 divide-y divide-white/10">
              {ARTICLES.slice(1).map((art) => (
                <div key={art.id} className="pt-6 first:pt-0">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-fg/45 font-medium">
                    {art.kicker}
                  </span>
                  <h4 className="mt-1.5 font-display font-medium text-xl text-fg leading-snug tracking-[-0.02em]">
                    {art.headline}
                  </h4>
                  <p className="mt-2 text-sm text-fg/65 font-light leading-relaxed">
                    {art.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setReading(art)}
                    className="mt-3 text-[11px] tracking-[0.18em] uppercase text-accent hover:text-fg transition-colors cursor-pointer"
                  >
                    Continue reading →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {reading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReading(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="atelier-card relative w-full max-w-xl rounded-2xl p-8 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setReading(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-[10px] tracking-[0.24em] uppercase text-accent">
                The Vaishnavi Times · {reading.kicker}
              </p>
              <h3 className="mt-3 font-display text-3xl text-fg leading-snug tracking-[-0.02em]">
                {reading.headline}
              </h3>
              <div className="my-5 h-[1px] w-14 bg-white/15" />
              <p className="text-[16px] leading-[1.85] text-fg/75 font-light">
                {reading.fullStory}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
