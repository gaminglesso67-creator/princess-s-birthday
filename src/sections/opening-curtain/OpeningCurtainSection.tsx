"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { birthdayConfig } from "@/data/birthdayConfig";
import {
  EDITORIAL_EASE,
  SculptedEclipseGlow,
} from "@/components/MotionPrimitives";

export function OpeningCurtainSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth interactive 3D tilt following cursor over the hero
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 90,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 90,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const crownScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const crownY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const spotlightFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-bg-0 pt-28 pb-24 px-6 md:px-12 border-b border-white/10"
    >
      {/* Sculpted warm candlelight & rose eclipse glow */}
      <SculptedEclipseGlow intensity="hero" />

      {/* Theatrical fading overhead spotlight beam */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: spotlightFade }}
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <motion.div
          animate={{ opacity: [0.38, 0.78, 0.38], scaleX: [0.96, 1.04, 0.96] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[min(960px,135vw)] h-[94svh] origin-top"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, transparent 142deg, rgba(243,200,140,0.22) 168deg, rgba(251,194,215,0.3) 180deg, rgba(243,200,140,0.22) 192deg, transparent 218deg)",
            filter: "blur(36px)",
            maskImage:
              "linear-gradient(to bottom, #000 10%, rgba(0,0,0,0.75) 55%, transparent 98%)",
          }}
        />
      </motion.div>

      {/* Photorealistic Ethereal Fantasy Princess Crown in the background */}
      <motion.div
        style={{
          scale: crownScale,
          y: crownY,
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.35, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center will-change-transform"
      >
        {/* Breathing ethereal fantasy light halo behind the crown */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.42, 0.78, 0.42],
            scale: [0.95, 1.08, 0.95],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[min(760px,92vw)] h-[min(420px,52vw)] rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(251,194,215,0.34) 0%, rgba(243,200,140,0.2) 45%, transparent 75%)",
          }}
        />

        {/* Continuously floating fantasy tiara with seamless radial mask */}
        <motion.div
          animate={{
            y: [0, -14, 0],
            rotate: [-0.8, 0.8, -0.8],
          }}
          transition={{
            duration: 6.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-[min(1080px,112vw)] aspect-[16/9] flex items-center justify-center"
          style={{
            maskImage:
              "radial-gradient(ellipse 68% 66% at 50% 50%, #000 45%, transparent 96%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 66% at 50% 50%, #000 45%, transparent 96%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/fantasy-crown.jpg"
            alt="Ethereal rose-gold and pink morganite fantasy princess tiara"
            className="w-full h-full object-contain mix-blend-lighten opacity-95 drop-shadow-[0_0_55px_rgba(251,194,215,0.28)]"
          />
        </motion.div>
      </motion.div>

      {/* Subtle radial vignette so centered typography stays razor-sharp over the crown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_center,rgba(13,7,11,0.48)_0%,rgba(13,7,11,0.14)_46%,rgba(13,7,11,0.72)_100%)]"
      />

      {/* Full-screen centered theatrical typography (Golden Ratio scale) */}
      <motion.div
        style={{ opacity: heroOpacity, y: titleY }}
        className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center pointer-events-none"
      >
        <h1 className="font-display font-bold leading-[0.96] tracking-[-0.04em]">
          <motion.span
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)", y: 24 }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
            className="block text-fg drop-shadow-[0_6px_30px_rgba(13,7,11,0.8)]"
          >
            {birthdayConfig.hero.lineOne}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)", y: 24 }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: EDITORIAL_EASE }}
            className="block font-hand font-bold text-[1.15em] text-accent drop-shadow-[0_8px_36px_rgba(13,7,11,0.85)] mt-1"
          >
            {birthdayConfig.hero.lineTwo}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EDITORIAL_EASE }}
          className="mt-[var(--phi-2)] max-w-md text-base sm:text-lg leading-[1.618] text-fg/85 font-normal drop-shadow-[0_2px_16px_rgba(13,7,11,0.9)]"
        >
          {birthdayConfig.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.56, ease: EDITORIAL_EASE }}
          className="mt-[var(--phi-3)] pointer-events-auto"
        >
          <a
            href="#crowning-bubu"
            className="atelier-btn inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold"
          >
            <span>Begin</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </motion.div>

      {/* Quiet bottom scroll cue */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[10px] tracking-[0.26em] uppercase text-fg/45"
      >
        29 December · Turning 19 · Vaishnavi
      </motion.div>
    </section>
  );
}
