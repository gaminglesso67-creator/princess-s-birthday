"use client";

import type { MemoryItem } from "@/data/birthdayConfig";

interface EditorialArtPrintProps {
  variant: MemoryItem["artVariant"];
  imageUrl?: string;
  alt: string;
}

export function EditorialArtPrint({
  variant,
  imageUrl,
  alt,
}: EditorialArtPrintProps) {
  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  switch (variant) {
    case "golden-arch":
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#efe4d3" />
          <circle cx="180" cy="175" r="78" fill="#d9a452" opacity="0.88" />
          <path
            d="M70 420 V195 C70 115 118 68 180 68 C242 68 290 115 290 195 V420 Z"
            fill="none"
            stroke="#544438"
            strokeWidth="1.5"
            opacity="0.55"
          />
          <path
            d="M0 320 Q120 278 220 314 T360 296 L360 420 L0 420 Z"
            fill="#c9896c"
            opacity="0.65"
          />
          <path
            d="M0 356 Q160 322 360 358 L360 420 L0 420 Z"
            fill="#8c6750"
            opacity="0.72"
          />
        </svg>
      );

    case "botanical":
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#f2ece0" />
          <circle cx="245" cy="115" r="56" fill="#e6cfa8" opacity="0.75" />
          <path
            d="M178 390 C175 290 182 200 196 95"
            stroke="#4a4035"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M180 305 C132 288 104 252 102 212 C142 224 169 258 180 305 Z"
            fill="#7b866d"
            opacity="0.85"
          />
          <path
            d="M185 245 C235 225 264 190 272 152 C230 162 198 198 185 245 Z"
            fill="#95a083"
            opacity="0.85"
          />
          <path
            d="M189 180 C146 164 126 132 126 98 C162 112 182 142 189 180 Z"
            fill="#c97b63"
            opacity="0.8"
          />
          <circle cx="196" cy="86" r="14" fill="#c49a45" opacity="0.88" />
        </svg>
      );

    case "starlight":
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#231e1b" />
          <path
            d="M210 112 A54 54 0 1 1 154 182 A44 44 0 1 0 210 112 Z"
            fill="#e8c882"
          />
          {[
            [88, 96, 2.5],
            [274, 88, 2],
            [116, 240, 2],
            [262, 215, 2.6],
            [152, 74, 1.8],
            [295, 165, 1.8],
            [74, 178, 1.6],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#f4e6c8" opacity="0.85" />
          ))}
          <path
            d="M180 250 L184 268 L202 272 L184 276 L180 294 L176 276 L158 272 L176 268 Z"
            fill="#d4a94e"
          />
          <path
            d="M0 342 Q120 315 240 338 T360 326 L360 420 L0 420 Z"
            fill="#322a25"
          />
        </svg>
      );

    case "morning-tea":
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#f5ede1" />
          <polygon points="0,0 245,0 135,420 0,420" fill="#eadbc4" opacity="0.65" />
          <ellipse cx="182" cy="312" rx="92" ry="18" fill="#d9cab4" />
          <path
            d="M118 228 H242 V266 C242 296 214 312 180 312 C146 312 118 296 118 266 Z"
            fill="#c97b63"
          />
          <path
            d="M242 240 C268 240 272 274 240 278"
            fill="none"
            stroke="#c97b63"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M158 205 Q148 182 162 162 M186 200 Q176 175 190 154 M210 206 Q202 186 214 168"
            fill="none"
            stroke="#8f7d6e"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );

    case "coastline":
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#efe9df" />
          <circle cx="242" cy="144" r="46" fill="#dfb16b" opacity="0.85" />
          <rect y="232" width="360" height="92" fill="#8b9ea6" opacity="0.62" />
          <path
            d="M0 264 Q90 252 180 264 T360 260"
            fill="none"
            stroke="#faf7f2"
            strokeWidth="1.8"
            opacity="0.8"
          />
          <path
            d="M0 294 Q110 284 210 295 T360 290"
            fill="none"
            stroke="#faf7f2"
            strokeWidth="1.4"
            opacity="0.65"
          />
          <path
            d="M0 318 Q150 296 360 326 L360 420 L0 420 Z"
            fill="#d7c2a3"
          />
        </svg>
      );

    case "ribbon":
    default:
      return (
        <svg viewBox="0 0 360 420" className="w-full h-full" aria-label={alt}>
          <rect width="360" height="420" fill="#f3ebe0" />
          <circle
            cx="180"
            cy="205"
            r="112"
            fill="none"
            stroke="#c49a45"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d="M90 212 C120 132 168 132 180 205 C192 132 240 132 270 212 C230 226 196 220 180 205 C164 220 130 226 90 212 Z"
            fill="#c49a45"
            opacity="0.82"
          />
          <path
            d="M176 208 C164 268 142 308 118 334 M184 208 C196 268 218 308 242 334"
            stroke="#a17b30"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="180" cy="205" r="14" fill="#faf7f2" stroke="#c49a45" strokeWidth="3" />
        </svg>
      );
  }
}
