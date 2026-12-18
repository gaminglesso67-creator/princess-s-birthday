"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { birthdayConfig, type StoryChapter } from "@/data/birthdayConfig";
import { CurtainReveal } from "@/components/MotionPrimitives";

function PromiseItem({ chapter }: { chapter: StoryChapter }) {
  const itemRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start 85%", "center 48%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const opacity = useTransform(smooth, [0, 1], [0.22, 1]);
  const y = useTransform(smooth, [0, 1], [18, 0]);
  const dotScale = useTransform(smooth, [0, 1], [0.6, 1]);

  return (
    <motion.article
      ref={itemRef}
      style={{ opacity, y }}
      className="relative pl-8 sm:pl-12 py-8 sm:py-10"
    >
      {/* Glowing focus node on the vertical golden-rose thread */}
      <motion.span
        style={{ scale: dotScale }}
        className="absolute left-[7px] sm:left-[11px] top-11 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_16px_rgba(245,169,188,0.85)]"
      />

      <p className="font-display font-bold text-2xl sm:text-4xl md:text-[2.65rem] leading-[1.14] tracking-[-0.03em] text-fg">
        {chapter.headline}
      </p>

      <p className="mt-4 text-base sm:text-lg text-fg/70 font-normal leading-relaxed max-w-2xl">
        {chapter.reflection}
      </p>

      <p className="mt-3 font-hand font-bold text-xl text-accent">
        {chapter.accentNote}
      </p>
    </motion.article>
  );
}

export function NeverForgetSection() {
  const containerRef = useRef<HTMLElement>(null);
  const chapters = birthdayConfig.story.chapters;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 65%"],
  });

  const threadScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
  });

  return (
    <section
      id="never-forget"
      ref={containerRef}
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-0 border-y border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <CurtainReveal className="mb-14">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
            Things I Never Want{" "}
            <span className="heading-baby-pink">You to Forget</span>
          </h2>
        </CurtainReveal>

        <div className="relative">
          {/* Quiet hairline base thread */}
          <div className="absolute left-[11px] sm:left-[15px] top-6 bottom-6 w-[1px] bg-white/10" />
          {/* Smooth spring-damped illuminated progress thread */}
          <motion.div
            style={{ scaleY: threadScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-6 bottom-6 w-[2px] bg-accent origin-top shadow-[0_0_14px_rgba(245,169,188,0.55)]"
          />

          <div className="divide-y divide-white/[0.06]">
            {chapters.map((chapter) => (
              <PromiseItem key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
