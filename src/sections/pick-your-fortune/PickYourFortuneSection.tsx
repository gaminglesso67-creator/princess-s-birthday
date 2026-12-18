"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CurtainReveal } from "@/components/MotionPrimitives";

const FORTUNES = [
  {
    id: "f1",
    label: "Rose-Gold Fold",
    fortune:
      "An unexpected door opens early this year — and it has your name written all over it.",
    luckyCharm: "Lucky detail: Warm sunlight & coffee",
  },
  {
    id: "f2",
    label: "Sakura Ribbon Fold",
    fortune:
      "Someone who adores you is quietly planning a smile you won't see coming.",
    luckyCharm: "Lucky detail: A pink evening sky",
  },
  {
    id: "f3",
    label: "Midnight Seal Fold",
    fortune:
      "The wish you keep closest to your heart tonight will find its way to you gently and surely.",
    luckyCharm: "Lucky detail: The number 29",
  },
];

export function PickYourFortuneSection() {
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const toggleFortune = (id: string) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section
      id="pick-fortune"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-b border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Pick <span className="heading-baby-pink">Your Fortune</span>
          </h2>
        </CurtainReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FORTUNES.map((item, idx) => {
            const isOpen = openedIds.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => toggleFortune(item.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="atelier-card min-h-[270px] rounded-2xl p-7 text-center flex flex-col items-center justify-center cursor-pointer transition-colors"
              >
                {!isOpen ? (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rotate-45 rounded-xl bg-bg-1 border border-accent/45 flex items-center justify-center mb-7">
                      <span className="-rotate-45 font-hand font-bold text-xl text-accent">
                        V
                      </span>
                    </div>
                    <p className="font-display text-xl font-medium text-fg">
                      {item.label}
                    </p>
                    <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-fg/45">
                      Tap to unfold
                    </p>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 22 }}
                    className="flex flex-col items-center"
                  >
                    <span className="text-[10px] tracking-[0.24em] uppercase text-accent mb-4">
                      Your Birthday Fortune
                    </span>
                    <p className="font-serif italic text-2xl text-fg leading-snug">
                      {item.fortune}
                    </p>
                    <div className="my-5 h-[1px] w-10 bg-accent/40" />
                    <p className="font-hand text-xl text-accent">
                      {item.luckyCharm}
                    </p>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
