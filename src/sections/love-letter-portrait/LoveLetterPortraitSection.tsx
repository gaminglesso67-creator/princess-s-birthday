"use client";

import { LoveLetterPortrait } from "@/components/experiences/LoveLetterPortrait";
import {
  DEFAULT_PORTRAIT_IMAGE_SRC,
  ORIGINAL_BACKGROUND,
} from "@/lib/love-letter-portrait/engine";

interface LoveLetterPortraitSectionProps {
  /** Override to designate any specific photograph of Vaishnavi */
  imageSrc?: string;
}

/**
 * Independent section placed immediately after the photo gallery (MemoryMuseumSection).
 * Preserves the original #050307 background and pure typographic canvas with minimal
 * framing text placed strictly outside the canvas.
 */
export function LoveLetterPortraitSection({
  imageSrc = DEFAULT_PORTRAIT_IMAGE_SRC,
}: LoveLetterPortraitSectionProps) {
  return (
    <section
      id="love-letter-portrait"
      style={{ backgroundColor: ORIGINAL_BACKGROUND }}
      className="relative w-full py-20 md:py-28 px-4 sm:px-8 border-b border-white/10 flex flex-col items-center justify-center gap-6"
    >
      {/* Minimal introductory line outside the canvas */}
      <p className="max-w-xl text-center text-sm sm:text-base text-[#f6e6ee]/80 font-normal leading-relaxed">
        If every word I ever said to you could become a picture, it would look like this.
      </p>

      {/* Pure original Love Letter Portrait Canvas 2D experience */}
      <div className="w-full max-w-4xl flex items-center justify-center">
        <LoveLetterPortrait imageSrc={imageSrc} />
      </div>

      {/* Small interaction instruction outside the canvas */}
      <div className="flex flex-col items-center gap-1.5 text-center">
        <p className="text-xs sm:text-sm text-[#f6e6ee]/60 font-normal">
          Move your finger across the portrait.
        </p>
        <p className="text-[11px] text-[#f6e6ee]/35">
          Original Love Letter Portrait concept by @arpita_techai
        </p>
      </div>
    </section>
  );
}
