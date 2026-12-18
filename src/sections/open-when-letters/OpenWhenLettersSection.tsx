"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { CurtainReveal } from "@/components/MotionPrimitives";

const ENVELOPES = [
  {
    id: "smile",
    prompt: "Open when you need a smile",
    note: "Pause whatever you're doing right now and remember that somewhere out there, someone smiles just thinking about the way you tell stories.",
  },
  {
    id: "heavy",
    prompt: "Open when the day feels heavy",
    note: "You do not have to carry everything at once, Vaishnavi. Rest is allowed. Tomorrow will meet you gentler, and you are never walking alone.",
  },
  {
    id: "sleep",
    prompt: "Open when you can't sleep",
    note: "Let the late-night thoughts wait until morning. Close your eyes, breathe slow, and remember how many good days are still ahead of you.",
  },
  {
    id: "doubt",
    prompt: "Open when you doubt yourself",
    note: "Look back at everything you have already navigated with grace. You are smarter, kinder, and far more capable than your doubts will ever admit.",
  },
  {
    id: "miss",
    prompt: "Open when you miss me",
    note: "Consider this a pocket-sized hug waiting for you whenever you need it. Reach out — even if it is just a single word, and my whole heart is right there with you.",
  },
  {
    id: "rain",
    prompt: "Open on a rainy evening",
    note: "Make something warm to drink, put on your favorite playlist, and let the world slow down. You deserve cozy, unhurried evenings.",
  },
];

export function OpenWhenLettersSection() {
  const [selected, setSelected] = useState<(typeof ENVELOPES)[number] | null>(
    null
  );

  return (
    <section
      id="open-when"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Open When... <span className="heading-baby-pink">Letters</span>
          </h2>
        </CurtainReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ENVELOPES.map((env, idx) => (
            <motion.button
              key={env.id}
              type="button"
              onClick={() => setSelected(env)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="atelier-card group rounded-2xl p-7 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="w-10 h-10 rounded-full bg-bg-0 border border-accent/35 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-bg-0 transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="w-6 h-6 rounded-full bg-accent/15 border border-accent/40 text-accent font-serif italic text-xs flex items-center justify-center">
                  V
                </span>
              </div>
              <p className="font-display font-medium text-xl text-fg leading-snug tracking-[-0.02em]">
                {env.prompt}
              </p>
              <p className="mt-4 text-[10px] tracking-[0.22em] uppercase text-fg/45 group-hover:text-accent transition-colors">
                Tap to unseal →
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="atelier-card relative w-full max-w-lg rounded-2xl p-8 sm:p-10 !border-accent/40"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close envelope"
                className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-[10px] tracking-[0.24em] uppercase text-accent">
                Unsealed Keepsake
              </p>
              <h3 className="mt-2 font-serif italic text-3xl text-fg">
                {selected.prompt}
              </h3>
              <div className="my-5 h-[1px] w-12 bg-accent/45" />
              <p className="text-[16px] leading-[1.85] text-fg/75 font-light">
                {selected.note}
              </p>
              <p className="mt-7 font-hand text-2xl text-accent">
                Always here for you, Princess.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
