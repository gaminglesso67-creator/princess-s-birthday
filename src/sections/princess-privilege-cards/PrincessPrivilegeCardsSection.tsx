"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Check } from "lucide-react";
import { CurtainReveal } from "@/components/MotionPrimitives";

const CARDS = [
  {
    id: "cravings",
    tier: "Rose-Gold Pass",
    title: "Midnight Craving Pass",
    front: "Redeemable for any sweet treat, coffee, or snack craving at any hour.",
    back: "Honored immediately with zero complaints and bonus napkins.",
  },
  {
    id: "veto",
    tier: "Royal Veto",
    title: "Ultimate Movie & Music Veto",
    front: "Instant authority over the playlist, restaurant, or movie queue.",
    back: "No voting required. Princess's choice stands final.",
  },
  {
    id: "pep-talk",
    tier: "Always Active",
    title: "Emergency Comfort & Pep Talk",
    front: "Use whenever a day feels too loud, too long, or slightly overwhelming.",
    back: "Includes full attention, quiet support, and bad jokes until you smile.",
  },
  {
    id: "forgive",
    tier: "VIP Status",
    title: "No-Questions-Asked Favor",
    front: "Good for one spontaneous favor, errand, or last-minute rescue mission.",
    back: "Unlimited recharges every 29 December.",
  },
];

export function PrincessPrivilegeCardsSection() {
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setRedeemed((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="privilege-cards"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <CurtainReveal className="max-w-2xl mb-12">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Princess <span className="heading-baby-pink">Privilege Cards</span>
          </h2>
        </CurtainReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card, idx) => {
            const isFlipped = redeemed.includes(card.id);
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ perspective: 1000 }}
                className="h-[285px]"
              >
                <motion.button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative w-full h-full text-left cursor-pointer focus:outline-none"
                >
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="atelier-card absolute inset-0 rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-accent">
                        {card.tier}
                      </span>
                      <Crown className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-medium leading-snug text-fg">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-fg/65 font-light">
                        {card.front}
                      </p>
                    </div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-accent/80">
                      Tap to flip & claim →
                    </p>
                  </div>

                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 rounded-2xl bg-accent text-bg-0 p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.22em] uppercase font-bold">
                        Privilege Active
                      </span>
                      <span className="w-6 h-6 rounded-full bg-bg-0 text-accent flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <p className="font-serif italic text-xl leading-relaxed font-medium">
                      {card.back}
                    </p>
                    <p className="text-[10px] tracking-[0.18em] uppercase opacity-75 font-medium">
                      Issued to Vaishnavi · 29 Dec
                    </p>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
