"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { CurtainReveal, SculptedEclipseGlow } from "@/components/MotionPrimitives";

const PRIZES = [
  { label: "Dessert Run", detail: "Any dessert you crave, anytime — my treat." },
  { label: "Movie Night", detail: "Full remote control: your film, your snacks." },
  { label: "Handwritten Poem", detail: "A brand-new handwritten poem just for Princess." },
  { label: "Golden Photo Walk", detail: "An unhurried golden-hour walk & coffee." },
  { label: "One Free Favor", detail: "Redeemable whenever you need a hand." },
  { label: "Surprise Treat", detail: "A mystery gift handpicked for Vaishnavi." },
];

const SLICE_COLORS = ["#1b1018", "#23141f", "#1e121b", "#1b1018", "#23141f", "#1e121b"];

export function PrincessSurpriseWheelSection() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<(typeof PRIZES)[number] | null>(null);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    const chosenIndex = Math.floor(Math.random() * PRIZES.length);
    const sliceAngle = 360 / PRIZES.length;
    const targetSliceCenter = chosenIndex * sliceAngle + sliceAngle / 2;
    const extraSpins = 360 * 5;
    const nextRotation =
      rotation +
      extraSpins +
      ((360 - targetSliceCenter - (rotation % 360) + 360) % 360);

    setRotation(nextRotation);
    setTimeout(() => {
      setWinner(PRIZES[chosenIndex]);
      setSpinning(false);
    }, 3800);
  };

  return (
    <section
      id="surprise-wheel"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-1 border-b border-white/10 flex flex-col items-center justify-center overflow-hidden"
    >
      <SculptedEclipseGlow intensity="subtle" />

      <div className="relative z-10 max-w-3xl mx-auto w-full flex flex-col items-center text-center">
        <CurtainReveal className="mb-10">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
            Princess&apos;s <span className="heading-baby-pink">Surprise Wheel</span>
          </h2>
        </CurtainReveal>

        <div className="relative w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] flex items-center justify-center">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
            <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[22px] border-t-accent" />
          </div>

          <motion.div
            animate={{ rotate: rotation }}
            transition={{ duration: 3.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full rounded-full border-[3px] border-accent/65 overflow-hidden relative bg-surface"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {PRIZES.map((prize, idx) => {
                const slice = (2 * Math.PI) / PRIZES.length;
                const start = idx * slice - Math.PI / 2;
                const end = start + slice;
                const x1 = 100 + 100 * Math.cos(start);
                const y1 = 100 + 100 * Math.sin(start);
                const x2 = 100 + 100 * Math.cos(end);
                const y2 = 100 + 100 * Math.sin(end);
                const midDeg = idx * (360 / PRIZES.length) + 30;

                return (
                  <g key={prize.label}>
                    <path
                      d={`M100,100 L${x1},${y1} A100,100 0 0,1 ${x2},${y2} Z`}
                      fill={SLICE_COLORS[idx]}
                      stroke="rgba(245,169,188,0.28)"
                      strokeWidth="0.8"
                    />
                    <text
                      x="100"
                      y="32"
                      textAnchor="middle"
                      fill="#fcf6f4"
                      fontSize="6.4"
                      fontWeight="600"
                      letterSpacing="0.06em"
                      transform={`rotate(${midDeg} 100 100)`}
                    >
                      {prize.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
              <circle
                cx="100"
                cy="100"
                r="18"
                fill="#0d070b"
                stroke="#f5a9bc"
                strokeWidth="2"
              />
              <text
                x="100"
                y="104"
                textAnchor="middle"
                fill="#f5a9bc"
                fontSize="11"
                fontStyle="italic"
                fontFamily="serif"
              >
                V
              </text>
            </svg>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={handleSpin}
          disabled={spinning}
          className="atelier-btn mt-10 inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-xs tracking-[0.2em] uppercase font-semibold disabled:opacity-60 cursor-pointer"
        >
          <RotateCw className={`w-4 h-4 ${spinning ? "animate-spin" : ""}`} />
          <span>{spinning ? "Spinning..." : "Spin the wheel"}</span>
        </button>

        {winner && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="atelier-card mt-6 rounded-2xl px-7 py-5 max-w-md w-full !border-accent/45"
          >
            <p className="text-[10px] tracking-[0.22em] uppercase text-accent">
              {winner.label}
            </p>
            <p className="mt-1.5 text-sm text-fg/80 font-light">
              {winner.detail}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
