# Srujana Bhavani — Portfolio Experience

Immersive single-viewport portfolio built with Next.js 14, Tailwind CSS, Framer Motion, and GSAP.

## Run locally

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000

## Features

- Cinematic loading with vertical glass-panel image reveal
- Fixed one-screen scenes (no page scroll) with movie-like transitions
- Soft spotlight cursor + subtle background parallax
- Fullscreen project slides (arrow keys supported)
- Procedural ambient music toggle (soft piano + rain + wind — no autoplay)

## Before you deploy

Replace placeholder links in `lib/data.ts`:

- Project `github` / `live` URLs
- `CONTACT.github` and `CONTACT.linkedin`

Swap assets in `public/` anytime:

- `tulips.jpg` — background (keep filename, or update paths in `ParallaxBackground` / `LoadingScreen`)
- `Srujana_Bhavani_Resume.pdf` — resume modal PDF
- `ambience.mp3` — looping ambient soundtrack (soft / cinematic / no vocals)
