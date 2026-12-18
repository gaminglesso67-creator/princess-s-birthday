"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { X } from "lucide-react";
import { birthdayConfig, type MemoryItem } from "@/data/birthdayConfig";
import { EditorialArtPrint } from "./EditorialArtPrint";
import { TiltPolaroidCard } from "./TiltPolaroidCard";
import { CurtainReveal } from "@/components/MotionPrimitives";

export function MemoryMuseumSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const colOneY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const colTwoY = useTransform(scrollYProgress, [0, 1], [-22, 30]);
  const colThreeY = useTransform(scrollYProgress, [0, 1], [32, -22]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMemory(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const memories = birthdayConfig.gallery.memories;
  const col1 = memories.filter((_, i) => i % 3 === 0);
  const col2 = memories.filter((_, i) => i % 3 === 1);
  const col3 = memories.filter((_, i) => i % 3 === 2);

  return (
    <section
      id="memory-museum"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-paper border-b border-ink/[0.06] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <CurtainReveal className="max-w-2xl mb-16 md:mb-24">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            {birthdayConfig.gallery.whisper}
          </h2>
          <p className="mt-4 text-base text-fg/65 font-normal leading-relaxed">
            {birthdayConfig.gallery.subheading}
          </p>
        </CurtainReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-9 items-start">
          <motion.div style={{ y: colOneY }} className="flex flex-col gap-12">
            {col1.map((memory) => (
              <TiltPolaroidCard
                key={memory.id}
                memory={memory}
                onSelect={setActiveMemory}
              />
            ))}
          </motion.div>

          <motion.div
            style={{ y: colTwoY }}
            className="flex flex-col gap-12 md:pt-12"
          >
            {col2.map((memory) => (
              <TiltPolaroidCard
                key={memory.id}
                memory={memory}
                onSelect={setActiveMemory}
              />
            ))}
          </motion.div>

          <motion.div
            style={{ y: colThreeY }}
            className="flex flex-col gap-12 lg:pt-6 md:col-span-2 lg:col-span-1"
          >
            {col3.map((memory) => (
              <TiltPolaroidCard
                key={memory.id}
                memory={memory}
                onSelect={setActiveMemory}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 bg-night/70 backdrop-blur-md flex items-center justify-center p-5 md:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-paper-card rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 border border-ink/10"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label="Close exhibit"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-paper/90 border border-ink/10 flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 aspect-[6/7] md:aspect-auto bg-paper-warm">
                <EditorialArtPrint
                  variant={activeMemory.artVariant}
                  imageUrl={activeMemory.imageUrl}
                  alt={activeMemory.title}
                />
              </div>

              <div className="md:col-span-6 p-7 md:p-10 flex flex-col justify-center">
                <span className="text-[11px] tracking-[0.24em] uppercase text-gold-deep font-medium">
                  {activeMemory.dateLabel}
                </span>
                <h3 className="mt-3 font-serif text-3xl text-ink font-normal">
                  {activeMemory.title}
                </h3>
                <p className="mt-2 font-hand text-2xl text-blush">
                  {activeMemory.caption}
                </p>
                <div className="my-6 h-[1px] w-12 bg-gold/45" />
                <p className="text-[15px] leading-relaxed text-ink-muted font-light">
                  {activeMemory.story}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
