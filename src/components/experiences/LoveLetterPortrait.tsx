"use client";

import { useEffect, useRef, useState } from "react";
import {
  createLoveLetterEngine,
  DEFAULT_PORTRAIT_IMAGE_SRC,
  ORIGINAL_BACKGROUND,
  type LoveLetterEngineHandle,
} from "@/lib/love-letter-portrait/engine";

export interface LoveLetterPortraitProps {
  /** Path to Vaishnavi's photograph (configurable, defaults to her portrait in public/photos/) */
  imageSrc?: string;
  /** Accessible description for the typographic portrait */
  ariaLabel?: string;
  className?: string;
}

/**
 * Isolated Next.js client component wrapping the original Canvas 2D Love Letter Portrait
 * by @arpita_techai, extended with responsive DPR scaling, IntersectionObserver pause/resume,
 * and full smartphone touch + pointer interaction.
 */
export function LoveLetterPortrait({
  imageSrc = DEFAULT_PORTRAIT_IMAGE_SRC,
  ariaLabel = "Interactive typographic portrait of Vaishnavi written with I love you in 12 languages",
  className = "",
}: LoveLetterPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<LoveLetterEngineHandle | null>(null);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const measureBounds = () => {
      const containerW = container.clientWidth || window.innerWidth - 32;
      const maxWidth = Math.min(containerW, 920);
      const maxHeight = Math.min(window.innerHeight * 0.84, 900);
      return { maxWidth, maxHeight };
    };

    const { maxWidth, maxHeight } = measureBounds();

    const engine = createLoveLetterEngine({
      canvas,
      imageSrc,
      maxWidth,
      maxHeight,
      onLoad: () => {
        setReady(true);
        setLoadError(null);
      },
      onError: (msg) => {
        setLoadError(msg);
      },
    });
    engineRef.current = engine;

    // Pause animation loop when scrolled out of viewport to save battery on mobile
    const io = new IntersectionObserver(
      ([entry]) => {
        engine.setVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    // Responsive canvas recalculation on container/viewport resize
    const ro = new ResizeObserver(() => {
      const next = measureBounds();
      engine.resize(next.maxWidth, next.maxHeight);
    });
    ro.observe(container);

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const { width, height } = engine.getLogicalSize();
      const x = ((clientX - rect.left) / rect.width) * width;
      const y = ((clientY - rect.top) / rect.height) * height;
      engine.setPointer(x, y);
    };

    // Desktop mouse + Pointer Events
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        canvas.setPointerCapture?.(e.pointerId);
      }
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const onPointerLeaveOrUp = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.type === "pointerleave" || e.type === "pointercancel") {
        engine.clearPointer();
      }
    };

    // Dedicated Touch Events (prevents accidental page scroll while actively brushing portrait)
    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      updatePointerFromClient(touch.clientX, touch.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      e.preventDefault();
      updatePointerFromClient(touch.clientX, touch.clientY);
    };

    const onTouchEnd = () => {
      engine.clearPointer();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerLeaveOrUp);
    canvas.addEventListener("pointercancel", onPointerLeaveOrUp);
    canvas.addEventListener("pointerleave", onPointerLeaveOrUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);
    canvas.addEventListener("touchcancel", onTouchEnd);

    return () => {
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerLeaveOrUp);
      canvas.removeEventListener("pointercancel", onPointerLeaveOrUp);
      canvas.removeEventListener("pointerleave", onPointerLeaveOrUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("touchcancel", onTouchEnd);
      engine.destroy();
      engineRef.current = null;
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: ORIGINAL_BACKGROUND }}
      className={`relative w-full flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        style={{
          display: "block",
          margin: "0 auto",
          cursor: "crosshair",
          touchAction: "none",
          backgroundColor: ORIGINAL_BACKGROUND,
        }}
      />

      {!ready && !loadError && (
        <p className="py-24 text-xs tracking-[0.16em] uppercase text-[#f6e6ee]/50">
          Composing portrait...
        </p>
      )}

      {loadError && (
        <p className="py-16 text-xs text-[#ffd6ea]/70">{loadError}</p>
      )}
    </div>
  );
}
