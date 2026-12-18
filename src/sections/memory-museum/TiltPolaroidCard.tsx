"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MemoryItem } from "@/data/birthdayConfig";
import { EditorialArtPrint } from "./EditorialArtPrint";

interface TiltPolaroidCardProps {
  memory: MemoryItem;
  onSelect: (memory: MemoryItem) => void;
}

export function TiltPolaroidCard({ memory, onSelect }: TiltPolaroidCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  });
  const sheenX = useTransform(mouseX, [0, 1], ["0%", "100%"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="w-full"
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(memory)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          rotateZ: memory.tilt,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          scale: 1.025,
          rotateZ: 0,
          transition: { type: "spring", stiffness: 260, damping: 20 },
        }}
        whileTap={{ scale: 0.99 }}
        className="group relative w-full text-left bg-paper-card p-3.5 pb-6 rounded-sm border border-ink/[0.08] shadow-[0_14px_34px_rgba(31,26,23,0.08)] hover:shadow-[0_24px_52px_rgba(31,26,23,0.14)] transition-shadow duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {/* Subtle warm light reflection sheen */}
        <motion.div
          style={{
            background: `radial-gradient(circle at ${sheenX.get()} 20%, rgba(255,250,240,0.38), transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm z-10"
        />

        {/* Framed photograph / fine-art print */}
        <div className="relative aspect-[6/7] w-full overflow-hidden bg-paper-warm">
          <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <EditorialArtPrint
              variant={memory.artVariant}
              imageUrl={memory.imageUrl}
              alt={memory.title}
            />
          </div>
          <span className="absolute top-3 left-3 bg-paper/85 backdrop-blur-sm text-[10px] tracking-[0.2em] uppercase text-ink/80 px-2.5 py-1 rounded-full">
            {memory.dateLabel}
          </span>
        </div>

        {/* Polaroid footer with caption & visible description */}
        <div className="pt-4 px-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-hand text-2xl leading-tight text-ink">
              {memory.title}
            </p>
            <span className="text-[11px] text-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              Expand →
            </span>
          </div>
          <p className="mt-1.5 text-sm text-ink-muted font-normal leading-relaxed">
            {memory.caption}
          </p>
        </div>
      </motion.button>
    </motion.div>
  );
}
