"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const PETAL_PHRASES = [
  "I love you",
  "मैं तुमसे प्यार करता हूँ",
  "Je t'aime",
  "Te amo",
  "Ti amo",
  "사랑해",
  "愛してる",
  "Always You",
  "Vaishnavi",
  "My Princess",
  "Eu te amo",
  "Seni seviyorum",
];

interface PetalSpec {
  ring: number; // 0 = innermost heart, 4 = outermost guard petals
  angle: number; // resting azimuth in radians
  length: number;
  width: number;
  openStart: number; // scroll progress when this ring starts opening
  openEnd: number;
  maxTilt: number; // outward bloom distance factor
  baseColor: string;
  midColor: string;
  tipColor: string;
  textColor: string;
  phrase: string;
  phase: number;
}

interface PollenSpec {
  angle: number;
  dist: number;
  size: number;
  speed: number;
  phase: number;
  hue: string;
}

// Deterministic botanical phyllotaxis (golden angle 137.508°) so the rose looks lush and natural
function createRosePetals(): PetalSpec[] {
  const petals: PetalSpec[] = [];
  const goldenAngle = 2.399963229728653;

  const rings = [
    // Outermost deep crimson guard petals (drawn first, behind)
    {
      ring: 4,
      count: 9,
      length: 138,
      width: 82,
      openStart: 0.24,
      openEnd: 0.88,
      maxTilt: 1.0,
      baseColor: "#4a0617",
      midColor: "#8c102e",
      tipColor: "#c42048",
      textColor: "rgba(255, 212, 224, 0.84)",
    },
    // Outer velvet ruby petals
    {
      ring: 3,
      count: 8,
      length: 118,
      width: 74,
      openStart: 0.3,
      openEnd: 0.9,
      maxTilt: 0.84,
      baseColor: "#690a22",
      midColor: "#b5183e",
      tipColor: "#e23d66",
      textColor: "rgba(255, 222, 232, 0.88)",
    },
    // Mid classic rose-red petals
    {
      ring: 2,
      count: 7,
      length: 96,
      width: 62,
      openStart: 0.38,
      openEnd: 0.92,
      maxTilt: 0.66,
      baseColor: "#8f1334",
      midColor: "#d62d59",
      tipColor: "#f3688c",
      textColor: "rgba(255, 234, 240, 0.92)",
    },
    // Inner warm blush-rose petals
    {
      ring: 1,
      count: 6,
      length: 72,
      width: 50,
      openStart: 0.46,
      openEnd: 0.95,
      maxTilt: 0.46,
      baseColor: "#b8254d",
      midColor: "#eb5980",
      tipColor: "#fba2bc",
      textColor: "rgba(255, 244, 248, 0.95)",
    },
    // Innermost tender pink heart petals
    {
      ring: 0,
      count: 5,
      length: 48,
      width: 36,
      openStart: 0.54,
      openEnd: 0.98,
      maxTilt: 0.26,
      baseColor: "#d6456c",
      midColor: "#f689a9",
      tipColor: "#ffd4e2",
      textColor: "rgba(255, 250, 252, 0.96)",
    },
  ];

  let idx = 0;
  for (const cfg of rings) {
    for (let i = 0; i < cfg.count; i++) {
      const baseAngle =
        (i / cfg.count) * Math.PI * 2 + cfg.ring * goldenAngle * 0.45;
      petals.push({
        ring: cfg.ring,
        angle: baseAngle,
        length: cfg.length * (0.94 + ((idx * 17) % 13) * 0.01),
        width: cfg.width * (0.95 + ((idx * 23) % 11) * 0.01),
        openStart: cfg.openStart,
        openEnd: cfg.openEnd,
        maxTilt: cfg.maxTilt,
        baseColor: cfg.baseColor,
        midColor: cfg.midColor,
        tipColor: cfg.tipColor,
        textColor: cfg.textColor,
        phrase: PETAL_PHRASES[idx % PETAL_PHRASES.length],
        phase: idx * 0.72,
      });
      idx++;
    }
  }
  return petals;
}

const ROSE_PETALS = createRosePetals();

const POLLEN_MOTES: PollenSpec[] = Array.from({ length: 28 }, (_, i) => ({
  angle: ((i * 137.5) * Math.PI) / 180,
  dist: 55 + ((i * 29) % 135),
  size: 1.4 + (i % 4) * 0.7,
  speed: 0.6 + (i % 5) * 0.22,
  phase: i * 0.9,
  hue: i % 3 === 0 ? "#f3c88c" : i % 2 === 0 ? "#fbc2d7" : "#ff8fab",
}));

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Draws text curved cleanly along a subtle botanical arc across a rose petal.
 */
function drawCurvedPetalText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  spreadAngle: number,
  yOffset: number
) {
  const chars = Array.from(text);
  if (chars.length === 0) return;

  const step = chars.length > 1 ? spreadAngle / (chars.length - 1) : 0;
  const startAngle = -spreadAngle / 2;

  for (let i = 0; i < chars.length; i++) {
    const a = startAngle + i * step;
    ctx.save();
    ctx.rotate(a);
    ctx.translate(0, -radius + yOffset);
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
}

export function BloomingLoveRoseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [bloomPercent, setBloomPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 68,
    damping: 20,
    mass: 0.65,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const p = clamp01(latest);
    progressRef.current = p;
    const pct = Math.round(p * 100);
    setBloomPercent((prev) => (prev === pct ? prev : pct));
    const nextStage = p < 0.34 ? 0 : p < 0.72 ? 1 : 2;
    setStageIndex((prev) => (prev === nextStage ? prev : nextStage));
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    let logicalW = 0;
    let logicalH = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      logicalW = Math.max(280, Math.floor(rect.width));
      logicalH = Math.max(320, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(logicalW * dpr);
      canvas.height = Math.round(logicalH * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;

    const drawLeaf = (
      originX: number,
      originY: number,
      side: -1 | 1,
      grow: number,
      sway: number,
      scale: number
    ) => {
      if (grow <= 0.01) return;
      const g = easeOutCubic(grow);
      ctx.save();
      ctx.translate(originX, originY);
      ctx.rotate(side * (0.58 + (1 - g) * 0.45) + sway * 0.5);
      ctx.scale(g * scale, g * scale);

      const leafGrad = ctx.createLinearGradient(0, 0, side * 95, -36);
      leafGrad.addColorStop(0, "#133b22");
      leafGrad.addColorStop(0.45, "#23633a");
      leafGrad.addColorStop(1, "#45945d");

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(side * 28, -32, side * 72, -30, side * 98, -6);
      ctx.bezierCurveTo(side * 68, 22, side * 24, 18, 0, 0);
      ctx.closePath();
      ctx.fillStyle = leafGrad;
      ctx.fill();

      // Delicate central leaf vein
      ctx.strokeStyle = "rgba(167, 232, 184, 0.34)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(side * 46, -6, side * 88, -6);
      ctx.stroke();

      // Subtle glowing love whisper tucked along the leaf
      if (g > 0.65) {
        ctx.save();
        ctx.fillStyle = `rgba(218, 248, 225, ${(g - 0.65) * 1.6})`;
        ctx.font = "italic 600 9px Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.translate(side * 48, -6);
        ctx.rotate(side === -1 ? 0.08 : -0.08);
        ctx.fillText(side === -1 ? "forever" : "vaishnavi", 0, 0);
        ctx.restore();
      }

      ctx.restore();
    };

    const render = (t: number) => {
      rafId = requestAnimationFrame(render);
      if (!visible || logicalW === 0 || logicalH === 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, logicalW, logicalH);

      const p = progressRef.current;
      // Gentle living evening breeze (continuous animation even when scroll stops)
      const sway = Math.sin(t * 0.0011) * 0.045;
      const breathe = Math.sin(t * 0.0018) * 0.025;

      const scale = Math.min(logicalW / 440, logicalH / 500, 1.15);
      const centerX = logicalW / 2;
      const stemBaseY = logicalH * 0.94;
      const flowerY = logicalH * 0.42;

      // 1. Soft crimson-rose ambient bloom aura behind the flower
      const auraStrength = clamp01((p - 0.25) / 0.65);
      if (auraStrength > 0.01) {
        const auraR = (150 + auraStrength * 110) * scale;
        const aura = ctx.createRadialGradient(
          centerX + sway * 80,
          flowerY,
          8,
          centerX + sway * 80,
          flowerY,
          auraR
        );
        aura.addColorStop(0, `rgba(235, 58, 102, ${0.32 * auraStrength})`);
        aura.addColorStop(0.5, `rgba(145, 18, 52, ${0.16 * auraStrength})`);
        aura.addColorStop(1, "rgba(13, 7, 11, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(centerX + sway * 80, flowerY, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Growing emerald botanical stem (scroll 0.0 -> 0.36)
      const stemGrow = easeOutCubic(clamp01(p / 0.36));
      const tipX = centerX + sway * 95 * stemGrow;
      const tipY = stemBaseY - (stemBaseY - flowerY) * stemGrow;

      if (stemGrow > 0.01) {
        const stemGrad = ctx.createLinearGradient(
          centerX,
          stemBaseY,
          tipX,
          tipY
        );
        stemGrad.addColorStop(0, "#11331e");
        stemGrad.addColorStop(0.55, "#235e37");
        stemGrad.addColorStop(1, "#398250");

        ctx.save();
        ctx.strokeStyle = stemGrad;
        ctx.lineWidth = Math.max(4, 6.5 * scale);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(centerX, stemBaseY);
        ctx.quadraticCurveTo(
          centerX - 18 * scale + sway * 40,
          (stemBaseY + tipY) * 0.52,
          tipX,
          tipY + 12 * scale
        );
        ctx.stroke();
        ctx.restore();

        // Two lush emerald rose leaves unfurling on scroll
        const leftLeafGrow = clamp01((p - 0.16) / 0.28);
        const rightLeafGrow = clamp01((p - 0.22) / 0.28);
        const leaf1Y = stemBaseY - (stemBaseY - flowerY) * 0.44;
        const leaf2Y = stemBaseY - (stemBaseY - flowerY) * 0.62;
        drawLeaf(
          centerX - 6 * scale + sway * 32,
          leaf1Y,
          -1,
          leftLeafGrow,
          sway,
          scale
        );
        drawLeaf(
          centerX + 2 * scale + sway * 52,
          leaf2Y,
          1,
          rightLeafGrow,
          sway,
          scale
        );
      }

      // 3. Green calyx sepals cradling the rose bud
      const budAppear = easeOutCubic(clamp01((p - 0.14) / 0.24));
      if (budAppear > 0.01) {
        ctx.save();
        ctx.translate(tipX, tipY);
        ctx.rotate(sway * 0.6);

        for (let s = 0; s < 5; s++) {
          const sa = (s / 5) * Math.PI * 2 + 0.3;
          ctx.save();
          ctx.rotate(sa);
          const sepalOpen = 0.4 + clamp01((p - 0.25) / 0.6) * 0.75;
          ctx.scale(budAppear * scale, budAppear * scale);

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(14, -38 * sepalOpen, 0, -78 * sepalOpen);
          ctx.quadraticCurveTo(-14, -38 * sepalOpen, 0, 0);
          ctx.closePath();
          ctx.fillStyle = "#1c4f2e";
          ctx.fill();
          ctx.restore();
        }

        // 4. Five concentric rings of velvety rose petals blooming open with curved love text
        for (let i = 0; i < ROSE_PETALS.length; i++) {
          const petal = ROSE_PETALS[i];
          const ringProgress = easeOutCubic(
            clamp01((p - petal.openStart) / (petal.openEnd - petal.openStart))
          );

          // Even in bud stage, petals are tightly cupped together before unfurling
          const openAmt = 0.14 + ringProgress * 0.86;
          const petalBreath =
            Math.sin(t * 0.0017 + petal.phase) * 0.032 * openAmt;
          const angle = petal.angle + sway * 0.4 + petalBreath;

          const pLen = petal.length * (0.42 + openAmt * 0.62) * budAppear * scale;
          const pWid = petal.width * (0.48 + openAmt * 0.56) * budAppear * scale;
          const radialShift =
            petal.maxTilt * (10 + ringProgress * 34) * budAppear * scale;

          ctx.save();
          ctx.rotate(angle);
          ctx.translate(0, -radialShift);

          // Rich multi-stop velvety botanical rose gradient
          const grad = ctx.createRadialGradient(
            0,
            -pLen * 0.18,
            pWid * 0.08,
            0,
            -pLen * 0.55,
            pLen * 0.98
          );
          grad.addColorStop(0, petal.baseColor);
          grad.addColorStop(0.58, petal.midColor);
          grad.addColorStop(1, petal.tipColor);

          // Soft natural shadow beneath each layered petal for real 3D depth
          ctx.shadowColor = "rgba(18, 2, 8, 0.48)";
          ctx.shadowBlur = 14 * scale;
          ctx.shadowOffsetY = 4 * scale;

          // Organic rose petal heart-rimmed silhouette
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(
            -pWid * 0.65,
            -pLen * 0.22,
            -pWid * 0.72,
            -pLen * 0.82,
            -pWid * 0.16,
            -pLen * 0.98
          );
          ctx.quadraticCurveTo(0, -pLen * 0.91, pWid * 0.16, -pLen * 0.98);
          ctx.bezierCurveTo(
            pWid * 0.72,
            -pLen * 0.82,
            pWid * 0.65,
            -pLen * 0.22,
            0,
            0
          );
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();

          // Delicate sunlit satin petal edge highlight
          ctx.shadowColor = "transparent";
          ctx.strokeStyle = "rgba(255, 215, 228, 0.22)";
          ctx.lineWidth = 0.85;
          ctx.stroke();

          // Animated multilingual love text woven smoothly along the petal curve
          const textAlpha = clamp01((ringProgress - 0.12) / 0.55);
          if (textAlpha > 0.04 && pLen > 34) {
            const shimmer = 0.78 + 0.22 * Math.sin(t * 0.0024 + petal.phase);
            const fontSize = Math.max(
              7,
              Math.round((petal.ring >= 3 ? 9.5 : petal.ring >= 1 ? 8.5 : 7.5) * scale)
            );
            ctx.save();
            ctx.fillStyle = petal.textColor;
            ctx.globalAlpha = textAlpha * shimmer;
            ctx.font = `600 ${fontSize}px Georgia, serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            drawCurvedPetalText(
              ctx,
              petal.phrase,
              pLen * 0.74,
              Math.min(1.05, 0.45 + ringProgress * 0.42),
              Math.sin(t * 0.002 + petal.phase) * 1.4
            );
            ctx.restore();
          }

          ctx.restore();
        }

        // 5. Luminous golden-amber stamen core glowing in the center at full bloom
        const coreGlow = easeOutCubic(clamp01((p - 0.52) / 0.42));
        if (coreGlow > 0.01) {
          const coreR = (16 + coreGlow * 14 + breathe * 12) * scale;
          const cg = ctx.createRadialGradient(0, 0, 1, 0, 0, coreR);
          cg.addColorStop(0, `rgba(255, 244, 214, ${0.95 * coreGlow})`);
          cg.addColorStop(0.45, `rgba(243, 200, 140, ${0.65 * coreGlow})`);
          cg.addColorStop(1, "rgba(243, 200, 140, 0)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(0, 0, coreR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 6. Floating golden-rose pollen motes rising softly as the rose blooms
      const moteAlpha = clamp01((p - 0.4) / 0.5);
      if (moteAlpha > 0.02) {
        for (const m of POLLEN_MOTES) {
          const orbit = m.angle + t * 0.00028 * m.speed;
          const lift = ((t * 0.018 * m.speed + m.phase * 18) % 90) - 45;
          const mx = tipX + Math.cos(orbit) * m.dist * scale * (0.4 + moteAlpha * 0.65);
          const my = tipY + Math.sin(orbit) * m.dist * 0.65 * scale - lift * scale;
          const twinkle = 0.45 + 0.55 * Math.sin(t * 0.003 + m.phase);

          ctx.save();
          ctx.globalAlpha = moteAlpha * twinkle * 0.8;
          ctx.fillStyle = m.hue;
          ctx.beginPath();
          ctx.arc(mx, my, m.size * scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const stageLines = [
    "Scroll gently to watch a rose rise out of the dark...",
    "Every velvet petal opens with a word meant only for you...",
    "In full bloom — real crimson, blush, and love for Vaishnavi.",
  ];

  return (
    <section
      id="blooming-rose"
      ref={sectionRef}
      className="relative w-full min-h-[210vh] bg-[#090408] border-b border-white/10"
    >
      <div className="sticky top-0 min-h-[100svh] w-full flex flex-col items-center justify-between py-20 px-6 md:px-12 overflow-hidden">
        {/* Top Heading */}
        <CurtainReveal className="relative z-10 text-center max-w-2xl">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            A Rose That <span className="heading-baby-pink">Blooms For You</span>
          </h2>
        </CurtainReveal>

        {/* Scroll-Driven Botanical Blooming Rose Canvas */}
        <div className="relative z-10 w-full max-w-[560px] flex-1 min-h-[380px] max-h-[62svh] flex items-center justify-center">
          <canvas
            ref={canvasRef}
            aria-label="Scroll-driven blooming crimson and blush rose with multilingual love text woven across its petals"
            className="w-full h-full block"
          />
        </div>

        {/* Bottom Scroll Caption & Bloom Progress */}
        <div className="relative z-10 text-center max-w-lg flex flex-col items-center gap-3">
          <motion.p
            key={stageIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="font-hand font-bold text-2xl sm:text-3xl text-[#fbc2d7]"
          >
            {stageLines[stageIndex]}
          </motion.p>

          <div className="flex items-center gap-3 w-48">
            <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${bloomPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#8c102e] via-[#e23d66] to-[#fbc2d7] transition-[width] duration-150"
              />
            </div>
            <span className="tabular-nums text-[10px] tracking-[0.2em] uppercase text-fg/55 w-9 text-right">
              {bloomPercent}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
