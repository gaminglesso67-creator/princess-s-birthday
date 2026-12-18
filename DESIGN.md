# DESIGN.md — Velvet Rose & Candlelight Atelier (Golden Ratio System)

## Typography & Golden Ratio ($\varphi = 1.618$)
- **Unified Primary Family:** `Bricolage Grotesque` (weights 400–800) used consistently across all headlines, subheadings, body copy, and controls.
- **Bold Cursive Focus Accent:** `Dancing Script` (weight 700) used strictly for focused romantic moments (Princess, Vaishnavi signatures, poetic highlights).
- **Golden Ratio Type Scale:**
  - Body base: `1rem` (`16px`), line-height `1.618`
  - Subheading (`h3`): `1.618rem` (`~26px`, bold `700`)
  - Section Heading (`h2`): `clamp(2.1rem, 4.236vw, 3.6rem)` (bold `700`)
  - Hero Display (`h1`): `clamp(2.618rem, 6.854vw, 6.854rem)` (bold `700`)
- **Golden Ratio Spacing Tokens:** `--phi-1: 1rem`, `--phi-2: 1.618rem`, `--phi-3: 2.618rem`, `--phi-4: 4.236rem`, `--phi-5: 6.854rem`.

## Interactive Atmosphere
- **Liquid Ripple Cursor (`LiquidRippleCursor.tsx`):** Translucent rose-gold and candlelight liquid ripples that trail cursor motion, swell on interactive hover, and bloom into concentric splash rings on click (disabled on coarse touch pointers and reduced motion).
- **Ambient Physics Particles (`LoveParticleField.tsx`):** Quiet floating rose embers, candlelight bokeh, and sakura petals responding gently to pointer breeze and scroll velocity.
