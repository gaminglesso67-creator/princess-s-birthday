"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SculptedEclipseGlow } from "@/components/MotionPrimitives";

export function FinalSakuraBloomSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Scroll-scrubbed realistic branch bloom reveal from left to right
  const revealClip = useTransform(
    scrollYProgress,
    [0, 0.78],
    ["inset(0% 94% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const branchScale = useTransform(scrollYProgress, [0, 0.85], [0.96, 1.03]);
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0, 1]);

  return (
    <section
      id="sakura-bloom"
      ref={ref}
      className="relative h-[200vh] w-full bg-bg-0 border-b border-white/10"
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col items-center justify-center px-6 md:px-12 overflow-hidden">
        <SculptedEclipseGlow intensity="subtle" />

        <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            The Final <span className="heading-baby-pink">Sakura Bloom</span>
          </h2>

          {/* Photorealistic macro cherry blossom branch blooming across the screen */}
          <div className="relative mt-8 w-full max-w-4xl aspect-[16/9] overflow-hidden rounded-3xl">
            <motion.div
              style={{
                clipPath: revealClip,
                scale: branchScale,
                maskImage:
                  "radial-gradient(ellipse 88% 84% at 50% 50%, #000 62%, transparent 100%)",
              }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sakura-branch.jpg"
                alt="Photorealistic cherry blossom branch in full bloom"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.p
            style={{ opacity: captionOpacity }}
            className="mt-6 font-hand font-bold text-2xl sm:text-3xl text-fg/92 max-w-2xl mx-auto"
          >
            Even in the quiet heart of December, everything around you finds a way to bloom, Vaishnavi.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
