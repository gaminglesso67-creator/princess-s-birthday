"use client";

import { useEffect, useRef } from "react";

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "ember" | "petal" | "bokeh";
  alpha: number;
  phase: number;
  rotation: number;
  vr: number;
  color: string;
}

interface BurstEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const EMBER_COLORS = ["#f5a9bc", "#f3c88c", "#ffdce5", "#e892a8"];

export function LoveParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const count = isMobile ? 56 : 115;

    const particles: AmbientParticle[] = Array.from({ length: count }, (_, i) => {
      const kind: AmbientParticle["kind"] =
        i % 7 === 0 ? "petal" : i % 5 === 0 ? "bokeh" : "ember";
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy:
          kind === "petal"
            ? 0.28 + Math.random() * 0.35
            : -(0.14 + Math.random() * 0.32),
        size:
          kind === "bokeh"
            ? 10 + Math.random() * 14
            : kind === "petal"
            ? 4.2 + Math.random() * 3.4
            : 1.4 + Math.random() * 2.2,
        kind,
        alpha:
          kind === "bokeh"
            ? 0.08 + Math.random() * 0.09
            : kind === "petal"
            ? 0.36 + Math.random() * 0.3
            : 0.42 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.018,
        color: EMBER_COLORS[i % EMBER_COLORS.length],
      };
    });

    const bursts: BurstEmber[] = [];

    // Interactive cursor breeze & scroll momentum
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, e.clientX - pointer.x));
        pointer.vy = Math.max(-18, Math.min(18, e.clientY - pointer.y));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      for (let i = 0; i < 7; i++) {
        const angle = (i / 7) * Math.PI * 2 + Math.random() * 0.5;
        const speed = 0.7 + Math.random() * 1.6;
        bursts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.85,
          size: 1.8 + Math.random() * 2.4,
          life: 0,
          maxLife: 48 + Math.random() * 32,
          color: EMBER_COLORS[i % EMBER_COLORS.length],
        });
      }
      if (bursts.length > 60) {
        bursts.splice(0, bursts.length - 60);
      }
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollImpulse = Math.max(-2.6, Math.min(2.6, scrollImpulse - dy * 0.014));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let t = 0;
    let rafId = 0;

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      if (document.hidden) return;

      t += 0.016;
      scrollImpulse *= 0.92;
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Gentle air current
        const driftX = Math.sin(t * 0.65 + p.phase) * 0.14;
        p.x += p.vx + driftX;
        p.y += p.vy + scrollImpulse * (p.kind === "bokeh" ? 0.35 : 0.75);
        p.rotation += p.vr;

        // Soft cursor breeze interaction
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 135;
          if (distSq > 1 && distSq < radius * radius) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 0.38;
            p.vx += (dx / dist) * force + pointer.vx * 0.012;
            p.vy += (dy / dist) * force + pointer.vy * 0.012;
          }
        }

        // Velocity damping back toward natural flow
        p.vx *= 0.975;
        const targetVy = p.kind === "petal" ? 0.42 : -0.22;
        p.vy += (targetVy - p.vy) * 0.02;

        // Seamless screen wrap
        if (p.y < -30) p.y = height + 25;
        if (p.y > height + 30) p.y = -25;
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        const pulse = 0.75 + 0.25 * Math.sin(t * 1.8 + p.phase);

        if (p.kind === "bokeh") {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, "rgba(245,169,188,0)");
          ctx.globalAlpha = p.alpha * pulse;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "petal") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.globalAlpha = p.alpha * pulse;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render click bloom embers
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += 1;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.96;
        b.vy = b.vy * 0.96 - 0.02;

        const fade = 1 - b.life / b.maxLife;
        ctx.globalAlpha = fade * 0.75;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size * (0.5 + fade * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-[15]"
    />
  );
}
