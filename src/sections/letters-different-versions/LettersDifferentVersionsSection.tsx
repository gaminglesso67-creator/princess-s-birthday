"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const VERSION_LETTERS = [
  {
    id: "first-met",
    persona: "The Me Who First Met You",
    era: "At the Very Beginning",
    salutation: "Dear Vaishnavi,",
    body: [
      "I had no idea back then how effortlessly you were about to become one of my favorite parts of every week. I just remember thinking: she has a warmth that makes everything around her feel a little gentler.",
      "If I could tap myself on the shoulder on that very first day, I would tell myself to pay close attention — because you were going to bring more laughter and comfort into my life than I ever expected.",
    ],
    signoff: "Still amazed from day one",
  },
  {
    id: "midnight",
    persona: "The 2 AM Overthinking Me",
    era: "Quiet Late Hours",
    salutation: "Hey Princess,",
    body: [
      "It is late, the world is quiet, and I just wanted to say the things that are easy to forget in the rush of daytime: thank you for being someone I never have to pretend around.",
      "Even when words fall short, knowing you are out there being your kind, brilliant, wonderfully stubborn self makes the whole world feel a little safer.",
    ],
    signoff: "Written under quiet stars",
  },
  {
    id: "today",
    persona: "The Today Me",
    era: "29 December",
    salutation: "Happy Birthday, Vaishnavi,",
    body: [
      "Today belongs completely to you. I hope you feel celebrated in every small way — in the laughter, in the quiet pauses, in the cake, and in every single corner of this little keepsake.",
      "Thank you for every memory you have given me this year. Watching you grow into an even brighter version of yourself has been a genuine joy.",
    ],
    signoff: "Cheering for you loudest today",
  },
  {
    id: "future",
    persona: "The Years-From-Now Me",
    era: "Many Decembers Ahead",
    salutation: "Dearest Princess,",
    body: [
      "Years from now, when we look back at this 29 December, I know we will still be smiling at how much heart went into every little chapter we shared.",
      "No matter how much life changes or how many new cities and seasons arrive, my wish for you stays the same: that you always know how deeply treasured you are.",
    ],
    signoff: "Always in your corner",
  },
];

export function LettersDifferentVersionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VERSION_LETTERS[activeIndex];

  return (
    <section
      id="letters-versions"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <CurtainReveal className="max-w-2xl mb-12">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Letters from{" "}
            <span className="heading-baby-pink">Different Versions of Me</span>
          </h2>
        </CurtainReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-2">
            {VERSION_LETTERS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative text-left rounded-xl px-5 py-4 transition-colors duration-200 cursor-pointer border border-transparent hover:border-white/10"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-version-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="atelier-card absolute inset-0 rounded-xl !border-accent/40"
                    />
                  )}
                  <span className="relative z-10 block">
                    <span
                      className={`block font-display text-lg font-medium transition-colors ${
                        isSelected ? "text-fg" : "text-fg/65 hover:text-fg"
                      }`}
                    >
                      {item.persona}
                    </span>
                    <span className="mt-1 block text-xs text-fg/45">
                      {item.era}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, clipPath: "inset(0% 0% 8% 0%)", y: 10 }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="atelier-card relative rounded-2xl p-8 sm:p-12"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-8">
                  <span className="text-xs tracking-[0.18em] uppercase text-accent">
                    {active.era}
                  </span>
                  <Feather className="w-4 h-4 text-accent/80" />
                </div>

                <p className="font-serif italic text-3xl text-fg mb-6">
                  {active.salutation}
                </p>

                <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.85] text-fg/75 font-light max-w-[65ch]">
                  {active.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-white/10">
                  <p className="font-hand text-3xl text-accent">
                    {active.signoff}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
