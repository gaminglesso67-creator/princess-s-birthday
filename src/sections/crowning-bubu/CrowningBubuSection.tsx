"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SculptedEclipseGlow } from "@/components/MotionPrimitives";

export function CrowningBubuSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Silk-smooth spring-damped scroll progress
  const smooth = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 22,
    mass: 0.6,
  });

  // Portrait rises softly into frame
  const portraitOpacity = useTransform(smooth, [0.08, 0.32], [0, 1]);
  const portraitY = useTransform(smooth, [0.08, 0.42], [44, 0]);

  // Hero fantasy crown glides smoothly down onto her head
  const crownY = useTransform(smooth, [0.05, 0.66], [-340, 0]);
  const crownX = useTransform(smooth, [0.05, 0.66], [36, 0]);
  const crownScale = useTransform(smooth, [0.05, 0.66], [1.55, 1]);
  const crownRotate = useTransform(smooth, [0.05, 0.66], [-6, 2.5]);
  const crownOpacity = useTransform(smooth, [0.04, 0.22], [0.25, 1]);

  // Ethereal coronation halo blooms softly as the crown settles on her head
  const haloOpacity = useTransform(smooth, [0.54, 0.78], [0, 0.85]);
  const haloScale = useTransform(smooth, [0.54, 0.82], [0.72, 1.08]);

  // "Happy Birthday BUBU" glides in smoothly beside her on the same scroll
  const textOpacity = useTransform(smooth, [0.38, 0.72], [0, 1]);
  const textX = useTransform(smooth, [0.38, 0.74], [48, 0]);
  const textY = useTransform(smooth, [0.38, 0.74], [18, 0]);
  const lineScaleX = useTransform(smooth, [0.52, 0.8], [0, 1]);

  return (
    <section
      id="crowning-bubu"
      ref={sectionRef}
      className="relative w-full min-h-[180vh] bg-bg-0 border-b border-white/10"
    >
      <div className="sticky top-0 min-h-[100svh] w-full flex items-center justify-center px-6 md:px-12 py-20 overflow-hidden">
        <SculptedEclipseGlow intensity="subtle" />

        <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left / Center: Female Character Portrait + Scroll-Descending Fantasy Crown */}
          <motion.div
            style={{ opacity: portraitOpacity, y: portraitY }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[390px] sm:max-w-[430px] aspect-[3/4] flex items-center justify-center">
              {/* Soft rose-gold ambient backlight behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(251,194,215,0.22)_0%,rgba(243,200,140,0.1)_48%,transparent_75%)] blur-3xl"
              />

              {/* Female character portrait with seamless radial edge blend */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 76% 80% at 50% 52%, #000 54%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 76% 80% at 50% 52%, #000 54%, transparent 98%)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bubu-portrait.jpg"
                  alt="Graceful birthday princess portrait"
                  className="w-full h-full object-cover object-top select-none"
                />
              </div>

              {/* Coronation halo bloom behind the crown as it lands */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: haloOpacity, scale: haloScale }}
                className="pointer-events-none absolute top-[17%] left-[51.5%] -translate-x-1/2 w-[52%] h-[16%] rounded-full blur-2xl z-10"
              >
                <div className="w-full h-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,194,215,0.62)_0%,rgba(243,200,140,0.36)_52%,transparent_80%)]" />
              </motion.div>

              {/* Transparent front-only Fantasy Tiara (zero background & no back hoop) gliding down onto her head */}
              <motion.div
                style={{
                  x: crownX,
                  y: crownY,
                  scale: crownScale,
                  rotate: crownRotate,
                  opacity: crownOpacity,
                }}
                className="pointer-events-none absolute top-[19.5%] left-[51.5%] -translate-x-1/2 w-[42%] z-20 will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/fantasy-crown-front.png"
                  alt="Transparent rose-gold fantasy princess tiara settling onto her head"
                  className="w-full h-auto object-contain drop-shadow-[0_6px_22px_rgba(251,194,215,0.45)]"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: "Happy Birthday BUBU" appearing smoothly beside her on the same scroll */}
          <motion.div
            style={{ opacity: textOpacity, x: textX, y: textY }}
            className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start will-change-transform"
          >
            <h2 className="font-display font-bold leading-[0.98] tracking-[-0.04em] text-fg text-5xl sm:text-6xl md:text-7xl">
              <span className="block">Happy Birthday</span>
              <span className="block mt-2 font-hand font-bold text-[1.18em] text-[#fbc2d7] drop-shadow-[0_0_34px_rgba(251,194,215,0.42)]">
                BUBU
              </span>
            </h2>

            <motion.div
              style={{ scaleX: lineScaleX }}
              className="mt-6 h-[1px] w-24 bg-gradient-to-r from-[#fbc2d7] via-[#f3c88c]/70 to-transparent origin-center lg:origin-left"
            />

            <p className="mt-5 max-w-md text-base sm:text-lg leading-[1.7] text-fg/75 font-normal">
              The crown finally found where it belongs — on the warmest, brightest heart turning nineteen today.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
