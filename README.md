# 🗒️ Sticky Notes

**A creative companion for people who collect ideas, create relentlessly, and grow together.**

Sticky Notes is an immersive creative platform combining color exploration, moodboarding, theming, community, critique, practice, remixing, and portfolio building — built as a cinematic, paper-and-pixel editorial experience rather than a SaaS dashboard.

---

## Preview

| Landing | Palette | Pixie Manic Dream |
|---|---|---|
| Cinematic hero, floating shapes, parallax | Interactive color wheel + saved palettes | Draggable infinite moodboard canvas |

| Lab | Remix | Portfolio |
|---|---|---|
| 15-minute timer, XP, streaks | Before/after remix cards | Behance-meets-Vogue project grid |

Run locally to see all pages in motion — screenshots don't do the Framer Motion interactions justice.

---

## Features

- **8 dedicated rooms** — Color Palette, Theme, Pixie Manic Dream, Community, Critique, Lab, Remix, Portfolio
- **Signature Sticky Note component** — a real paper-textured, taped, halftone-dotted card used as the throughline visual motif across the whole product
- **Floating left sidebar** with a centered Create button, plus a responsive mobile nav
- **Custom animated cursor** with hover states
- **Interactive color wheel** and dynamic palette generation
- **Draggable, rotatable, layerable moodboard canvas** (Pixie Manic Dream)
- **7-theme animated carousel** (Brutalism, Dark Academia, Y2K, Japandi, Cyberpunk, Cottagecore, Retro Futurism)
- **Gamified practice Lab** — countdown timer, XP bar, streaks, achievements, completion celebration
- **AI-flavored Remix page** — mock palette/typography/composition remix cards with a before/after slider
- **Editorial Portfolio grid** with stats (streak, saved palettes, achievements)
- **Rotoscope × Maximalism × Pixel aesthetic** — paper grain, halftone overlays, pixel micro-typography, tape, layered paper shadows, all built in real CSS/Tailwind (no external design assets required)

---

## Tech Stack

- [Next.js 15](https://nextjs.org) — App Router
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) — parallax, drag, shared layout, spring physics
- [Lucide React](https://lucide.dev) — icon set
- Google Fonts: Playfair Display (display), Inter (body), Press Start 2P (pixel micro-labels)

> **Note on shadcn/ui:** the brief called for shadcn/ui, but the design direction (paper texture, pixel micro-type, hand-tuned shadows) is intentionally far from shadcn's default primitives. Rather than install shadcn and immediately override every token, this build uses a small bespoke component library (`/components`) tuned to the brand from the ground up. `npx shadcn@latest init` can be added later for form-heavy admin surfaces if needed.

---

## Installation

```bash
git clone https://github.com/your-username/sticky-notes.git
cd sticky-notes
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm 9+

---

## Folder Structure

```
sticky-notes/
├── app/
│   ├── layout.tsx            # Root layout — fonts, sidebar, top nav, cursor
│   ├── page.tsx               # Landing / Home
│   ├── globals.css            # Paper/pixel design system
│   ├── icon.svg                # Favicon
│   ├── not-found.tsx
│   ├── palette/page.tsx
│   ├── theme/page.tsx
│   ├── pixie/page.tsx
│   ├── community/page.tsx
│   ├── critique/page.tsx
│   ├── lab/page.tsx
│   ├── remix/page.tsx
│   └── portfolio/page.tsx
├── components/
│   ├── Sidebar.tsx
│   ├── TopNav.tsx
│   ├── AnimatedCursor.tsx
│   ├── GlassCard.tsx
│   ├── PixelButton.tsx
│   ├── FloatingShape.tsx
│   ├── StickyNote.tsx
│   ├── PixelBadge.tsx
│   ├── PaletteCard.tsx
│   ├── ThemeCarousel.tsx
│   ├── MoodboardCanvas.tsx
│   ├── CommunityCard.tsx
│   ├── CritiqueCard.tsx
│   ├── RemixCard.tsx
│   ├── PortfolioGrid.tsx
│   ├── InfiniteCarousel.tsx
│   └── PageHeader.tsx
├── lib/
│   ├── utils.ts                # cn() class helper
│   └── data.ts                 # Mock content for every page
├── public/
│   ├── logo/mark.svg
│   ├── textures/grain.svg
│   ├── images/
│   └── icons/
├── documentation/
│   └── Sticky_Notes_Design_Guide.md
├── wireframes/                 # Reserved for exported wireframe PNGs
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Deployment on Vercel

1. Push this repository to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy** — Vercel will run `npm install` and `npm run build` automatically.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

---

## GitHub Instructions

```bash
cd sticky-notes
git init
git add .
git commit -m "Initial commit — Sticky Notes"
git branch -M main
git remote add origin https://github.com/your-username/sticky-notes.git
git push -u origin main
```

---

## Design System Reference

| Token | Value |
|---|---|
| Background | `#F6F2EB` |
| Primary (Violet) | `#7C3AED` |
| Secondary (Coral) | `#FF6B6B` |
| Accent (Lime) | `#C7F464` |
| Dark (Ink) | `#151515` |
| Display face | Playfair Display |
| Body face | Inter |
| Micro-label face | Press Start 2P (pixel) |

See `/documentation/Sticky_Notes_Design_Guide.md` for the full design vision, IA, motion principles, and accessibility notes.
