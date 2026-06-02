# AGENTS.md

## Project Overview

Youness Boussedari (BlackSide Security) — Cybersecurity portfolio website. Single-page app with dark theme, custom cursor, GSAP horizontal scroll, particle canvas, and animated sections.

- **Stack**: Vite 7 + React 19 + TypeScript 5.9 + Tailwind CSS 3.4
- **Entry**: `app/src/main.tsx` → `app/src/App.tsx`
- **Dev**: `npm run dev` (port 3000) — run from `app/`
- **Build**: `npm run build` (tsc + vite build)
- **Lint**: `npm run lint`

## Folder Structure

```
app/src/
  main.tsx              Entry point (font imports, root render)
  App.tsx               Root layout: AppProvider → global layers (AmbientOrbs, NoiseOverlay, CustomCursor, ScrollProgress) → Navigation → main[5 sections] → FooterSection
  index.css             CSS variables, spotlight-card effect, keyframes (float, pulseGlow, marquee, drift, shimmer, morphBlob, scrollDot), reduced-motion
  context/
    AppContext.tsx       Global state: isScrolled, scrollProgress, activeSection, cursorState
  components/
    AmbientOrbs.tsx     3 floating gradient blobs (carbon/ember/steel) with CSS drift animation
    CornerBrackets.tsx  L-brackets overlay for hovered cards
    CountUpStat.tsx     Animated counter (react-countup) with label
    CustomCursor.tsx    Dot + ring cursor with state-driven sizing (default/hover/text/view), lerp damping
    MagneticButton.tsx  Button that follows mouse within bounds (primary/ghost variants)
    Navigation.tsx      Fixed top nav, diamond logo, inline nav items, mobile hamburger overlay, "Start a project" CTA
    NoiseOverlay.tsx    Full-screen fixed noise texture (opacity 0.03)
    ScrollProgress.tsx  Fixed top progress bar
    SectionLabel.tsx    Label with line (e.g. "// About")
    SkillBar.tsx        Animated skill percentage bar with shimmer
    SocialIcon.tsx      Social link wrapper
    SpotlightCard.tsx   Mouse-position radial gradient card + optional 3D tilt, sets cursorState
    TechTag.tsx         Small rounded tech tag
    TextReveal.tsx      Character-by-character reveal with word wrapper
    ui/                 shadcn/ui components (installed but not actively used)
  sections/
    HeroSection.tsx     Canvas particles, background video, gradient mesh blobs, grid overlay, text reveal, avatar with floating tech icons on orbit ring, stats, scroll indicator
    AboutSection.tsx    Profile card (monogram YB, radial glow, corner brackets), bio, tech stack tags, stats grid, skill bars
    ServicesSection.tsx Service cards with icons and tags
    ProjectsSection.tsx GSAP horizontal scroll with ScrollTrigger + progress tracking, browser chrome, project images, tags, spotlight cards, "More on the way" end card
    FooterSection.tsx   Split layout: left brand + info + socials, right contact form (bottom-stroke inputs), background video, gradient blob, bottom bar with back-to-top
    ContactSection.tsx  ORPHANED — not imported in App.tsx
  data/
    projects.ts         3 projects (AI Cyber Guard, Jarvis, Multi-Model AI Routing)
    services.ts         5 services
    skills.ts           8 skills, 4 stats, techStack categories
  types/
    index.ts            Project, Service, Skill, Stat interfaces
  lib/
    utils.ts            cn() with clsx + tailwind-merge
  hooks/
    use-mobile.ts, useMousePosition.ts, useScrollProgress.ts
  pages/
    Home.tsx            Legacy Vite default (not used)
```

## Design System

| Token   | Value       | Usage            |
|---------|-------------|------------------|
| black   | `#050505`   | Background       |
| carbon  | `#121212`   | Card/Section bg  |
| bone    | `#f5f5f5`   | Primary text     |
| ember   | `#ff6b35`   | Accent / CTA     |
| steel   | `#8a8a8a`   | Muted text       |

Fonts: Playfair Display (display), Inter (body), JetBrains Mono (mono)

## Architecture & State

- **AppContext** provides scroll state, active section detection (intersection-based), and cursor state
- **Cursor state machine**: `default` → dot+ring normal | `hover` → ring expands | `text` → vertical bar | `view` → ring with "VIEW" label
- **Smooth scrolling**: Lenis (installed), scroll-behavior: smooth fallback
- **Custom cursor**: Hidden on touch devices via `hover: none` media query

## Key Behaviors

- All sections are direct children of `<main>` in `App.tsx` (no routing)
- `id` attributes enable nav scroll-to-hash behavior
- ProjectsSection uses GSAP `matchMedia` for desktop-only horizontal scroll
- SpotlightCard reads mouse position into CSS `--mouse-x` / `--mouse-y` custom properties
- Noise overlay is fixed full-screen with pointer-events:none

## Tooling Patterns

- `@/` alias mapped to `app/src/`
- Bitwise shift `1 << n` used for enum-like section tracking in main.tsx (for Accordion)
- `npm run dev` serves on port 3000
- `build` runs `tsc -b` first, then `vite build`
