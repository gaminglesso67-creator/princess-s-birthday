"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CurtainRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function CurtainReveal({
  children,
  className = "",
  delay = 0,
}: CurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.22, once: false });

  return (
    <motion.div
      ref={ref}
      data-in-view={inView ? "true" : "false"}
      initial={{
        opacity: 0,
        clipPath: "inset(0% 0% 16% 0%)",
        y: 16,
      }}
      whileInView={{
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
      }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{
        duration: 0.68,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FoilTiltSurfaceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Stable outer hit-target with inner 3D tilt + rose-gold specular spotlight sheen.
 */
export function FoilTiltSurface({
  children,
  className = "",
}: FoilTiltSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), {
    stiffness: 200,
    damping: 24,
  });
  const sheenBg = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${Math.round(x * 100)}% ${Math.round(
        y * 100
      )}%, rgba(240, 166, 184, 0.2), transparent 55%)`
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        <motion.div
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 rounded-2xl z-20 opacity-0 hover:opacity-100 transition-opacity duration-300"
        />
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Sculpted eclipse light source: pure rose-gold hue blobs carved by bg-0 erasers
 * so light feels physical and architectural rather than a flat wallpaper gradient.
 */
export function SculptedEclipseGlow({
  intensity = "hero",
}: {
  intensity?: "hero" | "subtle" | "finale";
}) {
  if (intensity === "subtle") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        <span className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-accent-deep/20 blur-[110px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Primary sculpted rose-gold arc */}
      <span
        className={`animate-eclipse absolute left-1/2 w-[780px] h-[420px] rounded-full bg-accent-deep/55 blur-[115px] ${
          intensity === "finale" ? "bottom-[-14%]" : "-top-[18%]"
        }`}
      />
      {/* Secondary warm rim */}
      <span
        className={`absolute right-[-6%] w-[280px] h-[280px] rounded-full bg-accent/30 blur-[110px] ${
          intensity === "finale" ? "bottom-[8%]" : "top-[4%]"
        }`}
      />
      {/* Dark bg-0 eraser carving the crescent silhouette */}
      <span
        className={`absolute left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-[260px] bg-bg-0 blur-[110px] z-[1] ${
          intensity === "finale" ? "bottom-[-26%]" : "-top-[26%]"
        }`}
      />
      {/* Luminous warm candlelight core above the eraser */}
      <span
        className={`absolute left-1/2 -translate-x-1/2 w-[220px] h-[160px] rounded-full bg-[#f3c88c]/40 blur-[85px] z-[2] ${
          intensity === "finale" ? "bottom-[8%]" : "top-[12%]"
        }`}
      />
    </div>
  );
}
