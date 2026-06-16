# Joe & The Juice — Interactive Brand Experience

A premium, scroll‑driven brand site for Joe & The Juice. The entire experience
is choreographed to the scroll position: a cinematic image‑sequence hero, floating
storytelling, a kinetic brand manifesto, a pinned horizontal product showcase, an
interactive menu index, and more — built to feel closer to Apple / Nike / Awwwards
than a traditional café website.

## Tech stack

- **Next.js (App Router) + TypeScript** — SSR for SEO, static export of the page.
- **GSAP + ScrollTrigger** — all scroll‑linked animation, pinning and scrubbing.
- **Lenis** — buttery smooth scrolling, fed from the GSAP ticker so every
  animation stays perfectly in sync with the wheel/touch.
- **SplitType** — line‑by‑line text reveals.
- **Canvas 2D** — the hero renders the image sequence frame‑by‑frame.

## The hero (centerpiece)

`public/frame` contains **480** sequential frames extracted from a brand video.

- `components/FramesProvider.tsx` preloads **every** frame (none skipped) into
  memory and reports real loading progress.
- `components/Preloader.tsx` shows a branded percentage loader until all frames
  are ready, then reveals the site.
- `components/Hero.tsx` pins the hero and drives a single GSAP timeline whose
  position maps 1:1 to the frame index. The canvas redraws on every scrub tick
  (object‑fit: cover, devicePixelRatio‑aware).
  - **Frames 296–308** — the floating “A CUP OF JOE” headline emerges with depth,
    blur and easing (not a plain fade).
  - **Frames 324–480** — four storytelling blocks float in/out, alternating
    left → right → left → right, each with continuous idle motion so the text
    feels alive in space.

## Sections

| Component | Description |
|---|---|
| `Navbar` | Fixed nav, blurs/condenses on scroll, full‑screen mobile menu. |
| `Hero` | Scroll‑scrubbed 480‑frame canvas sequence + storytelling. |
| `BrandStatement` | Scroll‑reactive kinetic marquee + masked line manifesto. |
| `PopularProducts` | Pinned horizontal product showcase (desktop) / stacked (mobile). |
| `AppPromo` | Joe Loyalty App, brand video with parallax. |
| `MenuShowcase` | Interactive category index with cursor‑following preview. |
| `StoreLocator` | Store list with open/closed status, sticky intro. |
| `Footer` | Link columns + giant animated wordmark. |
| `RevealManager` | Global `data-reveal` scroll‑reveal engine (batched + staggered). |
| `SmoothScroll` | Lenis ↔ ScrollTrigger integration + smooth anchor links. |

## Content & branding

- Colors, typography and identity come from `public/Branding.json`
  (pink `#F7C1D9`, Roboto Flex / Roboto Condensed).
- Copy is sourced from `public/file.html` and `public/menu.html` and centralised
  in `lib/site-data.ts`.
- Product and menu imagery is bundled locally under `public/images/`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Accessibility & performance

- Respects `prefers-reduced-motion` (no smooth scroll / pinning; static hero frame).
- All frames are tiny WebP (~14 KB avg); fonts self‑hosted via `next/font`.
- Transform/opacity‑only animations, capped DPR, lazy‑loaded media.
- Semantic HTML, SEO metadata, Open Graph and `Restaurant` JSON‑LD.
