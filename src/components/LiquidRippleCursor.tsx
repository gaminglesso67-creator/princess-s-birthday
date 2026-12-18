"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
  hue: string;
}

export function LiquidRippleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarse) return;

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

    const ripples: Ripple[] = [];
    const target = { x: -200, y: -200 };
    const current = { x: -200, y: -200 };
    const lastSpawn = { x: -200, y: -200 };
    let isHoveringInteractive = false;
    let haloRadius = 14;
    let visible = false;

    const spawnRipple = (
      x: number,
      y: number,
      maxRadius: number,
      alpha: number,
      lineWidth: number,
      warm = false
    ) => {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius,
        alpha,
        lineWidth,
        hue: warm ? "243, 200, 140" : "245, 169, 188",
      });
      if (ripples.length > 42) {
        ripples.shift();
      }
    };

    const isInteractiveTarget = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest("a, button, [role='button'], input, textarea, select")
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        current.x = e.clientX;
        current.y = e.clientY;
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
        visible = true;
      }

      const nowInteractive = isInteractiveTarget(e.target);
      if (nowInteractive && !isHoveringInteractive) {
        // Liquid hover entry bloom
        spawnRipple(e.clientX, e.clientY, 54, 0.42, 1.8, false);
        spawnRipple(e.clientX, e.clientY, 36, 0.32, 1.2, true);
      }
      isHoveringInteractive = nowInteractive;

      // Distance-throttled liquid trail ripples
      const dx = e.clientX - lastSpawn.x;
      const dy = e.clientY - lastSpawn.y;
      const dist = Math.hypot(dx, dy);
      const threshold = nowInteractive ? 24 : 38;
      if (dist > threshold) {
        spawnRipple(
          e.clientX,
          e.clientY,
          nowInteractive ? 46 : 34,
          nowInteractive ? 0.32 : 0.2,
          nowInteractive ? 1.4 : 1.0,
          Math.random() > 0.65
        );
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // Multi-ring liquid splash on click
      spawnRipple(e.clientX, e.clientY, 78, 0.55, 2.0, false);
      spawnRipple(e.clientX, e.clientY, 52, 0.42, 1.4, true);
    };

    const onPointerLeave = () => {
      visible = false;
      isHoveringInteractive = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let rafId = 0;

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      if (document.hidden) return;

      ctx.clearRect(0, 0, width, height);

      // Fluid spring follow
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      const targetHalo = isHoveringInteractive ? 26 : 13;
      haloRadius += (targetHalo - haloRadius) * 0.16;

      // Draw expanding liquid ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.085 + 0.45;
        const progress = r.radius / r.maxRadius;
        const fade = Math.max(0, 1 - progress);

        if (fade <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }

        // Soft liquid glow fill inside the ripple edge
        const grad = ctx.createRadialGradient(
          r.x,
          r.y,
          Math.max(0, r.radius - 10),
          r.x,
          r.y,
          r.radius
        );
        grad.addColorStop(0, `rgba(${r.hue}, 0)`);
        grad.addColorStop(1, `rgba(${r.hue}, ${r.alpha * fade * 0.32})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp liquid ring crest
        ctx.strokeStyle = `rgba(${r.hue}, ${r.alpha * fade})`;
        ctx.lineWidth = Math.max(0.4, r.lineWidth * fade);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw translucent liquid droplet halo around cursor
      if (visible) {
        const dropletGrad = ctx.createRadialGradient(
          current.x,
          current.y,
          0,
          current.x,
          current.y,
          haloRadius
        );
        dropletGrad.addColorStop(
          0,
          isHoveringInteractive
            ? "rgba(245, 169, 188, 0.22)"
            : "rgba(245, 169, 188, 0.12)"
        );
        dropletGrad.addColorStop(1, "rgba(245, 169, 188, 0)");

        ctx.fillStyle = dropletGrad;
        ctx.beginPath();
        ctx.arc(current.x, current.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = isHoveringInteractive
          ? "rgba(245, 169, 188, 0.65)"
          : "rgba(252, 246, 244, 0.35)";
        ctx.lineWidth = isHoveringInteractive ? 1.4 : 1;
        ctx.beginPath();
        ctx.arc(current.x, current.y, haloRadius * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-[45]"
    />
  );
}
