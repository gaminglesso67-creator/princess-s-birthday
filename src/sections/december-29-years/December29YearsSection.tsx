"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const MILESTONES = [
  {
    era: "The Early Decembers",
    title: "Where the spark began",
    detail:
      "Big dreams, bright curiosity, and a winter birthday that quietly made the end of every year the best part of the calendar.",
  },
  {
    era: "The Growing Years",
    title: "Finding your unmistakable voice",
    detail:
      "Learning, blooming, collecting friendships, and turning every challenge into quiet poise and warmth.",
  },
  {
    era: "29 December — Turning 19",
    title: "Radiant, cherished & wholly yourself",
    detail:
      "Stepping into 19 surrounded by people who adore your laugh, your heart, and the light you carry effortlessly.",
  },
  {
    era: "All the Decembers Ahead",
    title: "Unwritten golden chapters",
    detail:
      "New places, deeper joys, answered prayers, and decades more of 29 Decembers that keep getting sweeter.",
  },
];

export function December29YearsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="december-29"
      ref={ref}
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-b border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-fg leading-[1.06] tracking-[-0.04em]">
            29 December <span className="heading-baby-pink">Through the Years</span>
          </h2>
        </CurtainReveal>

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[1px] bg-white/12" />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-accent origin-top shadow-[0_0_12px_rgba(240,166,184,0.6)]"
          />

          <div className="space-y-12">
            {MILESTONES.map((item) => (
              <motion.div
                key={item.era}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="relative"
              >
                <span className="absolute -left-[27px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-bg-0 border-2 border-accent shadow-[0_0_10px_rgba(240,166,184,0.5)]" />
                <p className="text-[11px] tracking-[0.22em] uppercase text-accent font-medium">
                  {item.era}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-fg tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-fg/68 font-light max-w-2xl">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
