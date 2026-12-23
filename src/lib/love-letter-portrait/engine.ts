/**
 * Love Letter Portrait — Canvas 2D Engine
 *
 * Adapted from the original "Love letter portrait" by @arpita_techai (Arpita Tech AI):
 * https://github.com/Argupta99/creative-code-reels/tree/main/love-letter-portrait
 *
 * Original behavior preserved:
 * - Portrait constructed entirely from "I love you" in 12 languages.
 * - Monochrome luminance sampling (0.299R + 0.587G + 0.114B)^1.2 on #050307 background.
 * - Gaussian cursor/touch brush (radius 70px) revealing original photo RGB colours and
 *   gentle sinusoidal vertical float (6 * sin(t / 400 + seed)).
 */

export const LOVE_WORDS: readonly string[] = [
  "I love you",
  "मैं तुमसे प्यार करती हूँ",
  "আমি তোমাকে ভালোবাসি",
  "Je t'aime",
  "Te amo",
  "Ti amo",
  "Ich liebe dich",
  "사랑해",
  "愛してる",
  "Seni seviyorum",
  "Eu te amo",
  "Я тебя люблю",
];

// Configurable default photograph path (Vaishnavi's actual close-up portrait from public/photos/)
export const DEFAULT_PORTRAIT_IMAGE_SRC = "/photos/memory-02.jpg";

export const ORIGINAL_BACKGROUND = "#050307";
export const FONT_PX = 9;
export const LINE_HEIGHT = 11;
export const HOVER_RADIUS = 70;
const HOVER_SQ = HOVER_RADIUS * HOVER_RADIUS;
const WORD_GAP = 4;

interface WordCell {
  text: string;
  x: number;
  cx: number;
  y: number;
  r: number;
  g: number;
  b: number;
  grey: number;
  greyStyle: string;
  seed: number;
}

export interface LoveLetterEngineOptions {
  canvas: HTMLCanvasElement;
  imageSrc: string;
  maxWidth: number;
  maxHeight: number;
  onLoad?: () => void;
  onError?: (message: string) => void;
}

export interface LoveLetterEngineHandle {
  resize: (maxWidth: number, maxHeight: number) => void;
  setPointer: (x: number, y: number) => void;
  clearPointer: () => void;
  setVisible: (visible: boolean) => void;
  getLogicalSize: () => { width: number; height: number };
  destroy: () => void;
}

/**
 * Creates and manages the Love Letter Portrait Canvas 2D simulation.
 * Pure client-side module; safe to import in Next.js without touching browser globals on import.
 */
export function createLoveLetterEngine(
  options: LoveLetterEngineOptions
): LoveLetterEngineHandle {
  const { canvas, imageSrc, onLoad, onError } = options;
  const ctx = canvas.getContext("2d");

  const srcCanvas = document.createElement("canvas");
  const srcCtx = srcCanvas.getContext("2d", { willReadFrequently: true });

  let words: WordCell[] = [];
  let logicalW = 0;
  let logicalH = 0;
  let dpr = 1;
  let loadedImg: HTMLImageElement | null = null;
  let maxW = options.maxWidth;
  let maxH = options.maxHeight;

  const pointer = { x: -999, y: -999 };
  let isVisible = true;
  let destroyed = false;
  let rafId = 0;

  const fontSpec = `600 ${FONT_PX}px serif`;

  function buildLayout(img: HTMLImageElement) {
    if (!ctx || !srcCtx || destroyed) return;

    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);

    // Fit cleanly inside both maxHeight (<= 900 like original) and container maxWidth
    let h = Math.min(maxH, 900);
    let w = Math.round(h * aspect);

    if (w > maxW) {
      w = Math.max(240, Math.floor(maxW));
      h = Math.round(w / aspect);
    }

    logicalW = w;
    logicalH = h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    canvas.style.width = `${logicalW}px`;
    canvas.style.height = `${logicalH}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = fontSpec;
    ctx.textBaseline = "middle";

    // Sample image pixels at logical resolution (exact original sampling algorithm)
    srcCanvas.width = logicalW;
    srcCanvas.height = logicalH;
    srcCtx.drawImage(img, 0, 0, logicalW, logicalH);
    const pixels = srcCtx.getImageData(0, 0, logicalW, logicalH).data;

    // Cache measured word widths so layout stays instant on resize
    const widthCache = new Map<string, number>();
    for (const phrase of LOVE_WORDS) {
      widthCache.set(phrase, ctx.measureText(phrase).width);
    }

    const nextWords: WordCell[] = [];
    for (let y = LINE_HEIGHT / 2; y < logicalH; y += LINE_HEIGHT) {
      let x = -Math.random() * 40;
      const cy = Math.min(logicalH - 1, Math.max(0, Math.round(y)));

      while (x < logicalW) {
        const text = LOVE_WORDS[Math.floor(Math.random() * LOVE_WORDS.length)];
        const wordW = widthCache.get(text) ?? ctx.measureText(text).width;
        const centerX = x + wordW / 2;
        const cx = Math.min(logicalW - 1, Math.max(0, Math.round(centerX)));
        const idx = (cy * logicalW + cx) * 4;

        const r = pixels[idx];
        const g = pixels[idx + 1];
        const b = pixels[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const grey = Math.round(255 * Math.pow(lum, 1.2));

        nextWords.push({
          text,
          x,
          cx: centerX,
          y,
          r,
          g,
          b,
          grey,
          greyStyle: `rgb(${grey},${grey},${grey})`,
          seed: Math.random() * 10,
        });

        x += wordW + WORD_GAP;
      }
    }

    words = nextWords;
    renderFrame(performance.now());
  }

  function renderFrame(t: number) {
    if (!ctx || logicalW === 0 || logicalH === 0) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = ORIGINAL_BACKGROUND;
    ctx.fillRect(0, 0, logicalW, logicalH);
    ctx.font = fontSpec;
    ctx.textBaseline = "middle";

    const px = pointer.x;
    const py = pointer.y;
    const pointerActive = px > -500 && py > -500;

    for (let i = 0; i < words.length; i++) {
      const wd = words[i];

      if (!pointerActive) {
        ctx.fillStyle = wd.greyStyle;
        ctx.fillText(wd.text, wd.x, wd.y);
        continue;
      }

      const dx = wd.cx - px;
      const dy = wd.y - py;
      const distSq = dx * dx + dy * dy;

      // Exact original Gaussian falloff; skip negligible tail (< 0.002) for mobile smoothness
      if (distSq > HOVER_SQ * 6.2) {
        ctx.fillStyle = wd.greyStyle;
        ctx.fillText(wd.text, wd.x, wd.y);
        continue;
      }

      const near = Math.exp(-distSq / HOVER_SQ);
      const r = Math.round(wd.grey + (wd.r - wd.grey) * near);
      const g = Math.round(wd.grey + (wd.g - wd.grey) * near);
      const b = Math.round(wd.grey + (wd.b - wd.grey) * near);
      const lift = near * 6 * Math.sin(t / 400 + wd.seed);

      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillText(wd.text, wd.x, wd.y - lift);
    }
  }

  function loop(t: number) {
    if (destroyed || !isVisible) {
      rafId = 0;
      return;
    }
    renderFrame(t);
    rafId = requestAnimationFrame(loop);
  }

  function ensureRunning() {
    if (destroyed || !isVisible || rafId !== 0) return;
    rafId = requestAnimationFrame(loop);
  }

  // Preload photograph
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.decoding = "async";
  img.onload = () => {
    if (destroyed) return;
    loadedImg = img;
    buildLayout(img);
    onLoad?.();
    ensureRunning();
  };
  img.onerror = () => {
    if (destroyed) return;
    onError?.(`Failed to load portrait image: ${imageSrc}`);
  };
  img.src = imageSrc;

  return {
    resize(nextMaxWidth: number, nextMaxHeight: number) {
      if (destroyed) return;
      if (
        Math.abs(nextMaxWidth - maxW) < 4 &&
        Math.abs(nextMaxHeight - maxH) < 4
      ) {
        return;
      }
      maxW = nextMaxWidth;
      maxH = nextMaxHeight;
      if (loadedImg) {
        buildLayout(loadedImg);
      }
    },
    setPointer(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
      ensureRunning();
    },
    clearPointer() {
      pointer.x = -999;
      pointer.y = -999;
      if (!isVisible && loadedImg) {
        renderFrame(performance.now());
      }
    },
    setVisible(visible: boolean) {
      isVisible = visible;
      if (visible) {
        ensureRunning();
      } else if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    getLogicalSize() {
      return { width: logicalW, height: logicalH };
    },
    destroy() {
      destroyed = true;
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      words = [];
      loadedImg = null;
    },
  };
}
