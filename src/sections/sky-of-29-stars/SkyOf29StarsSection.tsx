"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

interface StarNode {
  id: number;
  x: number;
  y: number;
  size: number;
  isHeart?: boolean;
  wish: string;
}

// 29 interactive stars positioned along the bold cursive "Vaishnavi" + Heart silhouette (100 x 56)
const STAR_NODES: StarNode[] = [
  // V
  { id: 1, x: 10.5, y: 21, size: 9, wish: "A year of mornings you never have to rush through." },
  { id: 2, x: 13.5, y: 37, size: 10, wish: "Laughter that makes your cheeks ache in the best way." },
  { id: 3, x: 17.5, y: 20, size: 9, wish: "Quiet evenings that feel like a warm embrace." },
  // a
  { id: 4, x: 21.5, y: 30, size: 9, wish: "Every secret prayer answered gently and on time." },
  { id: 5, x: 24.5, y: 36, size: 9, wish: "Coffee that always tastes just right." },
  // i
  { id: 6, x: 29, y: 24, size: 10, wish: "People who celebrate you loudly and love you softly." },
  { id: 7, x: 28.5, y: 35, size: 9, wish: "Bold adventures that turn into favorite stories." },
  // s
  { id: 8, x: 34, y: 29, size: 9, wish: "Peace of mind on every single rainy day." },
  { id: 9, x: 33.2, y: 36, size: 9, wish: "Songs that instantly lift your whole mood." },
  // h
  { id: 10, x: 39.5, y: 19, size: 10, wish: "Golden sunsets caught at the exact right minute." },
  { id: 11, x: 38.5, y: 35, size: 9, wish: "Courage whenever you step into something new." },
  { id: 12, x: 43, y: 32, size: 9, wish: "Soft landings if anything ever feels bumpy." },
  // n
  { id: 13, x: 47.5, y: 30, size: 9, wish: "Stories and films that stay in your heart." },
  { id: 14, x: 51.5, y: 35, size: 9, wish: "Small surprises on ordinary Tuesdays." },
  // a
  { id: 15, x: 56.5, y: 30, size: 9, wish: "Pride in how far you have already come." },
  { id: 16, x: 59.5, y: 36, size: 9, wish: "Good health, deep rest, and bright energy." },
  // v
  { id: 17, x: 63.8, y: 29, size: 9, wish: "Zero doubt about how deeply you matter." },
  { id: 18, x: 66.2, y: 36, size: 10, wish: "Memories worth framing on every wall." },
  { id: 19, x: 69, y: 29, size: 9, wish: "Kindness returning to you tenfold." },
  // i
  { id: 20, x: 73, y: 24, size: 10, wish: "Sweet desserts with zero regrets." },
  { id: 21, x: 72.5, y: 35, size: 9, wish: "Creative sparks that light up your days." },
  // Flourish under-sweep
  { id: 22, x: 26, y: 42, size: 8, wish: "Calm seas and gentle winds ahead." },
  { id: 23, x: 42, y: 43, size: 8, wish: "Dreams that grow bigger than your fears." },
  { id: 24, x: 58, y: 42, size: 8, wish: "Warm hugs whenever you need them most." },
  // Heart (5 stars)
  { id: 25, x: 85.5, y: 23.5, size: 10, isHeart: true, wish: "Moments where time pauses just for you." },
  { id: 26, x: 79.5, y: 21.5, size: 10, isHeart: true, wish: "Sakura skies in every season of life." },
  { id: 27, x: 91.5, y: 21.5, size: 10, isHeart: true, wish: "Joy that lingers long after the celebration." },
  { id: 28, x: 80.8, y: 31.5, size: 9, isHeart: true, wish: "A heart that always feels safe and cherished." },
  { id: 29, x: 85.5, y: 38.5, size: 11, isHeart: true, wish: "The happiest, brightest 29 December ever, Vaishnavi." },
];

// 92 deterministic ambient background stars so the 29 stars blend naturally into a real night sky
const AMBIENT_STARS = Array.from({ length: 92 }, (_, i) => {
  const hash1 = ((i * 73 + 19) * 37) % 94;
  const hash2 = ((i * 41 + 11) * 53) % 90;
  return {
    id: `bg-${i}`,
    x: 3 + hash1,
    y: 5 + hash2,
    size: i % 6 === 0 ? 3.5 : i % 3 === 0 ? 2.5 : 1.6,
    opacity: 0.25 + (i % 5) * 0.12,
    duration: 2.6 + (i % 5) * 0.85,
    delay: (i % 7) * 0.45,
  };
});

export function SkyOf29StarsSection() {
  const [litStars, setLitStars] = useState<number[]>([]);
  const [activeStar, setActiveStar] = useState<StarNode | null>(null);

  const allLit = litStars.length === STAR_NODES.length;

  const handleStarClick = (star: StarNode) => {
    setActiveStar(star);
    setLitStars((prev) => (prev.includes(star.id) ? prev : [...prev, star.id]));
  };

  const lightAll = () => {
    setLitStars(STAR_NODES.map((s) => s.id));
    setActiveStar(STAR_NODES[28]);
  };

  return (
    <section
      id="sky-29-stars"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-[#090508] text-fg border-b border-white/10 flex flex-col items-center justify-between gap-8 overflow-hidden"
    >
      {/* Ambient random starry night sky (blends the 29 stars until all are lit) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          allLit ? "opacity-25" : "opacity-100"
        }`}
      >
        {AMBIENT_STARS.map((s) => (
          <span
            key={s.id}
            style={
              {
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
                opacity: s.opacity,
                "--twinkle-duration": `${s.duration}s`,
                "--twinkle-delay": `${s.delay}s`,
              } as CSSProperties
            }
            className="animate-twinkle absolute rounded-full bg-[#fcf6f4]"
          />
        ))}
      </div>

      {/* Top header */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <CurtainReveal>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-fg tracking-[-0.04em]">
            A Sky Full of <span className="heading-baby-pink">29 Stars</span>
          </h2>
        </CurtainReveal>

        <div className="flex items-center gap-3">
          <span className="tabular-nums text-xs tracking-[0.2em] uppercase text-accent">
            {litStars.length} / 29
          </span>
          <button
            type="button"
            onClick={lightAll}
            className="atelier-btn-ghost rounded-full px-4 py-2 text-[11px] tracking-[0.16em] uppercase cursor-pointer"
          >
            Light all 29
          </button>
        </div>
      </div>

      {/* Starry sky stage — hidden bold cursive "Vaishnavi" + Heart ONLY illuminates once all 29 are lit */}
      <div className="relative z-10 w-full max-w-5xl flex-1 flex items-center justify-center">
        <div className="relative w-full aspect-[100/56]">
          {/* Grand reveal: bold cursive Vaishnavi + Heart constellation (invisible until all 29 stars are lit) */}
          <AnimatePresence>
            {allLit && (
              <motion.svg
                key="constellation-reveal"
                viewBox="0 0 100 56"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
                fill="none"
              >
                <defs>
                  <filter id="starlight-reveal-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="0.9" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Bold cursive "Vaishnavi" illuminated in glowing starlight */}
                <motion.text
                  x="42"
                  y="35"
                  textAnchor="middle"
                  fill="#fcf6f4"
                  stroke="#f3c88c"
                  strokeWidth="0.18"
                  filter="url(#starlight-reveal-glow)"
                  style={{
                    fontFamily: "var(--font-cursive), Georgia, serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                    fontSize: "15.5px",
                    letterSpacing: "0.02em",
                  }}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
                >
                  Vaishnavi
                </motion.text>

                {/* Delicate starlight flourish beneath the name */}
                <motion.path
                  d="M 18 41.5 Q 42 45 66 41"
                  stroke="rgba(243, 200, 140, 0.7)"
                  strokeWidth="0.35"
                  strokeLinecap="round"
                  filter="url(#starlight-reveal-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.25, ease: EDITORIAL_EASE }}
                />

                {/* Glowing Heart beside her name */}
                <motion.path
                  d="M 85.5 38.5 C 77 32.2 75.5 22 80.5 19.2 C 83.2 17.8 85 20.5 85.5 23.5 C 86 20.5 87.8 17.8 90.5 19.2 C 95.5 22 94 32.2 85.5 38.5 Z"
                  stroke="#f5a9bc"
                  strokeWidth="0.6"
                  fill="rgba(245, 169, 188, 0.16)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#starlight-reveal-glow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: EDITORIAL_EASE }}
                />
              </motion.svg>
            )}
          </AnimatePresence>

          {/* 29 clickable stars blending naturally into the night sky (no connecting lines before all 29 are lit) */}
          {STAR_NODES.map((star, idx) => {
            const isLit = litStars.includes(star.id);
            const isActive = activeStar?.id === star.id;

            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(star)}
                style={{
                  left: `${star.x}%`,
                  top: `${(star.y / 56) * 100}%`,
                }}
                aria-label={`Star ${star.id}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-2.5 cursor-pointer focus:outline-none"
              >
                <span
                  style={
                    {
                      width: isLit ? star.size : Math.max(6, star.size - 2),
                      height: isLit ? star.size : Math.max(6, star.size - 2),
                      "--twinkle-duration": `${2.8 + (idx % 4) * 0.65}s`,
                      "--twinkle-delay": `${(idx % 5) * 0.4}s`,
                    } as CSSProperties
                  }
                  className={`block rounded-full transition-all duration-300 group-hover:scale-150 ${
                    isActive
                      ? "bg-[#fff8e8] shadow-[0_0_24px_6px_rgba(243,200,140,0.95)] scale-125"
                      : isLit
                      ? star.isHeart
                        ? "bg-accent shadow-[0_0_16px_4px_rgba(245,169,188,0.85)]"
                        : "bg-[#f3c88c] shadow-[0_0_14px_3px_rgba(243,200,140,0.75)]"
                      : "animate-twinkle bg-white/60 group-hover:bg-accent"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom floating starlight wish */}
      <div className="relative z-10 w-full max-w-xl">
        <AnimatePresence mode="wait">
          {activeStar ? (
            <motion.div
              key={activeStar.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="atelier-card rounded-2xl px-6 py-5 text-center backdrop-blur-xl bg-[#160d14]/85"
            >
              <p className="tabular-nums text-[10px] tracking-[0.22em] uppercase text-accent">
                {allLit
                  ? "All 29 Stars Illuminated"
                  : `Star ${activeStar.id} of 29`}
              </p>
              <p className="mt-1.5 font-hand font-bold text-2xl sm:text-3xl text-fg">
                {activeStar.wish}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="sky-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="atelier-card rounded-2xl px-6 py-5 text-center backdrop-blur-xl bg-[#160d14]/75"
            >
              <p className="text-sm text-fg/75">
                Tap the brighter stars hidden across the night sky — something special appears when all 29 are lit.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
