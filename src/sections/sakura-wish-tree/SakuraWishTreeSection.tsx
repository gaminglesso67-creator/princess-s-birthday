"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { CurtainReveal, SculptedEclipseGlow } from "@/components/MotionPrimitives";

interface WishTag {
  id: string;
  text: string;
  x: number; // percentage (12..84) inside canopy
  y: number; // percentage (8..58) inside canopy
  rotate: number;
}

const STORAGE_KEY = "vaishnavi_sakura_wishes_v2";
const DETACH_THRESHOLD_PX = 250; // Requires a strong, intentional pull to the extreme right

const INITIAL_WISHES: WishTag[] = [
  { id: "w1", text: "Unrushed mornings & warm tea", x: 20, y: 22, rotate: -3 },
  { id: "w2", text: "Endless laughter this year", x: 52, y: 14, rotate: 2 },
  { id: "w3", text: "Every dream blooming softly", x: 76, y: 30, rotate: -2 },
];

function pickRandomCanopySpot(existing: WishTag[]): { x: number; y: number } {
  let best = { x: 18 + Math.random() * 64, y: 10 + Math.random() * 48 };
  let bestMinDist = -1;

  // Sample 14 candidate spots and pick the one furthest from existing tags
  for (let attempt = 0; attempt < 14; attempt++) {
    const cx = 14 + Math.random() * 70;
    const cy = 8 + Math.random() * 52;
    let minDist = Infinity;
    for (const w of existing) {
      const d = Math.hypot(cx - w.x, (cy - w.y) * 1.4);
      if (d < minDist) minDist = d;
    }
    if (minDist > bestMinDist) {
      bestMinDist = minDist;
      best = { x: Math.round(cx * 10) / 10, y: Math.round(cy * 10) / 10 };
    }
  }
  return best;
}

function ElasticWishRibbon({
  wish,
  index,
  onRemove,
}: {
  wish: WishTag;
  index: number;
  onRemove: (id: string) => void;
}) {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const [readyToUntie, setReadyToUntie] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const restLength = 34;

  // Deterministic organic wind parameters per ribbon so they sway in a gentle wave
  const windDuration = 3.4 + (index % 4) * 0.65;
  const windDelay = (index % 5) * 0.45;
  const windArc = 3.8 + (index % 3) * 1.4;
  const windDrift = 3.5 + (index % 3) * 1.5;

  // Live elastic quadratic Bezier string path from branch anchor (0,0) to dragged tag top
  const stringPath = useTransform([dragX, dragY], ([dx, dy]: number[]) => {
    const endX = dx;
    const endY = restLength + dy;
    // Slight natural sag when resting, taut curve when stretched
    const stretch = Math.hypot(dx, dy);
    const midX = endX * 0.48;
    const midY = endY * 0.52 + Math.max(0, 8 - stretch * 0.06);
    return `M 0 0 Q ${midX} ${midY} ${endX} ${endY}`;
  });

  // Gentle tag tilt responding to horizontal pull
  const dragRotate = useTransform(dragX, [-220, 0, 280], [18, wish.rotate, -26]);

  useMotionValueEvent(dragX, "change", (latest) => {
    const shouldUntie = latest > DETACH_THRESHOLD_PX;
    if (shouldUntie !== readyToUntie) {
      setReadyToUntie(shouldUntie);
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: -14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, x: 180, rotate: 18, scale: 0.8 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      style={{ left: `${wish.x}%`, top: `${wish.y}%` }}
      className="absolute -translate-x-1/2 select-none"
    >
      {/* Branch anchor knot */}
      <span className="pointer-events-none block w-2 h-2 rounded-full bg-accent/85 mx-auto shadow-[0_0_8px_rgba(245,169,188,0.8)]" />

      {/* Gentle continuous wind pendulum pivoting from the branch knot */}
      <motion.div
        style={{ originX: "50%", originY: "0px" }}
        animate={
          isDragging
            ? { rotate: 0, x: 0, y: 0 }
            : {
                rotate: [-windArc, windArc * 0.85, -windArc * 0.45, windArc, -windArc],
                x: [-windDrift, windDrift * 0.7, -windDrift * 0.35, windDrift, -windDrift],
                y: [0, -1.5, 0.8, -1, 0],
              }
        }
        transition={
          isDragging
            ? { duration: 0.25 }
            : {
                duration: windDuration,
                delay: windDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="relative will-change-transform"
      >
        {/* Live elastic SVG string */}
        <svg
          width="1"
          height="1"
          className="pointer-events-none absolute -top-1 left-1/2 overflow-visible"
        >
          <motion.path
            d={stringPath}
            fill="none"
            stroke={readyToUntie ? "#ff7b93" : "rgba(245, 169, 188, 0.78)"}
            strokeWidth={readyToUntie ? 2.2 : 1.5}
            strokeLinecap="round"
          />
        </svg>

        {/* Draggable elastic wish card with real rubber-band tension */}
        <motion.div
          drag
          dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
          dragSnapToOrigin
          dragElastic={0.48}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 240, bounceDamping: 14 }}
          style={{
            x: dragX,
            y: dragY,
            rotate: dragRotate,
            marginTop: restLength - 4,
          }}
          whileDrag={{ scale: 1.05, zIndex: 40 }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => {
            setIsDragging(false);
            if (dragX.get() > DETACH_THRESHOLD_PX) {
              onRemove(wish.id);
            } else {
              setReadyToUntie(false);
            }
          }}
          className={`relative inline-flex flex-col items-center w-max max-w-[220px] cursor-grab active:cursor-grabbing rounded-2xl px-4 py-2.5 text-center backdrop-blur-md border transition-colors ${
            readyToUntie
              ? "bg-[#33101c]/95 border-[#ff7b93] shadow-[0_0_24px_rgba(255,123,147,0.45)]"
              : "bg-[#1b1018]/88 border-accent/40 hover:border-accent/80 shadow-[0_8px_22px_rgba(0,0,0,0.35)]"
          }`}
        >
          {/* Tiny string eyelet */}
          <span className="pointer-events-none w-1.5 h-1.5 rounded-full bg-bg-0 border border-accent/70 -mt-1 mb-1.5" />
          <p className="font-sans font-normal text-xs sm:text-sm leading-snug tracking-[0.01em] text-fg/92">
            {wish.text}
          </p>
          {readyToUntie && (
            <p className="mt-1 font-sans font-normal text-[10px] tracking-[0.14em] uppercase text-[#ff9bb0]">
              Release to untie
            </p>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const INITIAL_WISHES_JSON = JSON.stringify(INITIAL_WISHES);
const wishListeners = new Set<() => void>();

function subscribeWishes(listener: () => void) {
  wishListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    wishListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getWishesSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? INITIAL_WISHES_JSON;
  } catch {
    return INITIAL_WISHES_JSON;
  }
}

function getWishesServerSnapshot(): string {
  return INITIAL_WISHES_JSON;
}

function createRandomWish(text: string, existing: WishTag[]): WishTag {
  const spot = pickRandomCanopySpot(existing);
  return {
    id: `wish-${Date.now()}`,
    text,
    x: spot.x,
    y: spot.y,
    rotate: (Math.random() - 0.5) * 8,
  };
}

function saveWishes(next: WishTag[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  wishListeners.forEach((fn) => fn());
}

export function SakuraWishTreeSection() {
  const wishesJson = useSyncExternalStore(
    subscribeWishes,
    getWishesSnapshot,
    getWishesServerSnapshot
  );

  let wishes: WishTag[] = INITIAL_WISHES;
  try {
    const parsed = JSON.parse(wishesJson) as WishTag[];
    if (Array.isArray(parsed)) wishes = parsed;
  } catch {
    wishes = INITIAL_WISHES;
  }

  const [input, setInput] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Falling sakura petals canvas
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
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 22 }, (_, i) => ({
      x: Math.random() * (canvas.clientWidth || 800),
      y: Math.random() * (canvas.clientHeight || 500),
      r: 4 + (i % 5) * 1.4,
      vx: -0.35 - Math.random() * 0.4,
      vy: 0.5 + Math.random() * 0.6,
      angle: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.03,
      color: i % 2 === 0 ? "rgba(245,169,188,0.8)" : "rgba(255,220,230,0.65)",
    }));

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!visible) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of petals) {
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.35;
        p.y += p.vy;
        p.angle += p.va;
        if (p.y > h + 15) {
          p.y = -15;
          p.x = Math.random() * w;
        }
        if (p.x < -15) p.x = w + 15;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };
    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, []);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    saveWishes([...wishes, createRandomWish(trimmed, wishes)]);
    setInput("");
  };

  const handleRemoveWish = (id: string) => {
    saveWishes(wishes.filter((w) => w.id !== id));
  };

  return (
    <section
      id="sakura-tree"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-0 border-b border-white/10 flex flex-col items-center justify-between gap-6 overflow-hidden"
    >
      <SculptedEclipseGlow intensity="subtle" />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
      />

      {/* Full-bleed photorealistic night-lit Sakura Tree background */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sakura-tree.jpg"
          alt="Night-lit Sakura cherry blossom tree in full bloom"
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,7,11,0.18)_0%,rgba(13,7,11,0.78)_100%)]" />
      </div>

      {/* Top centered title */}
      <CurtainReveal className="relative z-10 text-center">
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
          Make a Wish <span className="heading-baby-pink">Under the Sakura Tree</span>
        </h2>
        <p className="mt-2 text-xs text-fg/55">
          Pull any ribbon gently to stretch it — pull far right to untie and remove
        </p>
      </CurtainReveal>

      {/* Interactive canopy stage where wishes hang at random spots with elastic strings */}
      <div className="relative z-10 flex-1 w-full max-w-5xl min-h-[380px] sm:min-h-[440px]">
        <AnimatePresence>
          {wishes.map((wish, idx) => (
            <ElasticWishRibbon
              key={wish.id}
              wish={wish}
              index={idx}
              onRemove={handleRemoveWish}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom floating wish input */}
      <form
        onSubmit={handleAddWish}
        className="relative z-10 w-full max-w-lg flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={64}
          placeholder="Tie a wish onto the branches..."
          className="flex-1 rounded-full bg-[#160d14]/88 backdrop-blur-md border border-white/15 px-5 py-3.5 text-sm text-fg placeholder:text-fg/45 focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="atelier-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer"
        >
          <span>Tie Wish</span>
        </button>
      </form>
    </section>
  );
}
