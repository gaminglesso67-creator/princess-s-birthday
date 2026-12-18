"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, RotateCcw } from "lucide-react";
import { CurtainReveal } from "@/components/MotionPrimitives";

export function FindHiddenPhotographSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const paintVeil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#261e2a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(240,166,184,0.22)";
    for (let i = 0; i < 36; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (i * canvas.height) / 36);
      ctx.lineTo(canvas.width, (i * canvas.height) / 36 + 18);
      ctx.stroke();
    }

    ctx.fillStyle = "#f0a6b8";
    ctx.font = "500 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RUB GENTLY TO REVEAL", canvas.width / 2, canvas.height / 2);
  };

  useEffect(() => {
    paintVeil();
  }, []);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <section
      id="hidden-photo"
      className="relative min-h-[100svh] w-full py-24 px-6 md:px-12 bg-bg-0 border-b border-white/10 flex flex-col items-center justify-center"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <CurtainReveal className="max-w-lg">
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Find the <span className="heading-baby-pink">Hidden Photograph</span>
          </h2>
        </CurtainReveal>

        <div className="atelier-card mt-12 p-4 pb-8 rounded-xl w-full max-w-sm">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#141017]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/golden-memory.jpg"
              alt="The first time we spent time together outside class"
              className="w-full h-full object-cover object-top"
            />

            {!revealed && (
              <canvas
                ref={canvasRef}
                width={360}
                height={450}
                onPointerDown={(e) => {
                  setIsDrawing(true);
                  scratch(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (isDrawing) scratch(e.clientX, e.clientY);
                }}
                onPointerUp={() => setIsDrawing(false)}
                onPointerLeave={() => setIsDrawing(false)}
                className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
              />
            )}
          </div>

          <div className="pt-5 px-1 text-left">
            <p className="font-hand text-2xl text-fg">
              The first time we spent time together outside class — a golden memory saved just for you.
            </p>
            <p className="mt-1 text-[11px] tracking-[0.18em] uppercase text-fg/45">
              Golden Memory · Vaishnavi
            </p>
          </div>
        </div>

        <div className="mt-7 flex items-center gap-4">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="atelier-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.18em] uppercase cursor-pointer"
            >
              <Eye className="w-4 h-4 text-accent" />
              <span>Reveal full photograph</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setRevealed(false);
                setTimeout(paintVeil, 20);
              }}
              className="atelier-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.18em] uppercase cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-accent" />
              <span>Cover with foil again</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
