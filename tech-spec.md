# Youness Boussedari | BlackSide Security - Technical Specification

---

## 1. Development Environment

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v3.4
- **Routing**: Not required (single-page portfolio)
- **Target**: Modern browsers (Chrome, Firefox, Safari, Edge)

---

## 2. Dependencies

### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.3.0 | UI framework |
| `react-dom` | ^18.3.0 | React DOM renderer |
| `typescript` | ^5.5.0 | Type safety |
| `vite` | ^5.3.0 | Build tool & dev server |

### Styling
| Package | Version | Purpose |
|---------|---------|---------|
| `tailwindcss` | ^3.4.0 | Utility-first CSS framework |
| `postcss` | ^8.4.0 | CSS processing |
| `autoprefixer` | ^10.4.0 | Vendor prefix automation |
| `@tailwindcss/typography` | ^0.5.0 | Prose typography plugin |

### Animation
| Package | Version | Purpose |
|---------|---------|---------|
| `framer-motion` | ^11.0.0 | React animation library (text reveals, hover, gestures) |
| `gsap` | ^3.12.0 | Core animation engine (ScrollTrigger, timelines) |
| `lenis` | ^1.1.0 | Smooth inertia scrolling |
| `react-countup` | ^6.5.0 | Animated number counters |

### 3D & Visual Effects
| Package | Version | Purpose |
|---------|---------|---------|
| `three` | ^0.169.0 | 3D rendering engine |
| `@react-three/fiber` | ^8.17.0 | React renderer for Three.js |
| `@react-three/drei` | ^9.114.0 | Three.js helpers (shaders, effects) |
| `@react-three/postprocessing` | ^2.16.0 | Post-processing effects (Bloom, Vignette) |

### Icons
| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react` | ^0.400.0 | Icon library |

### Fonts
| Package | Version | Purpose |
|---------|---------|---------|
| `@fontsource/playfair-display` | ^5.0.0 | Display serif font |
| `@fontsource/inter` | ^5.0.0 | Body sans-serif font |
| `@fontsource/jetbrains-mono` | ^5.0.0 | Monospace font for labels |

### Dev Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `@types/react` | ^18.3.0 | React type definitions |
| `@types/react-dom` | ^18.3.0 | React DOM type definitions |
| `@types/three` | ^0.169.0 | Three.js type definitions |
| `@vitejs/plugin-react` | ^4.3.0 | Vite React plugin |
| `eslint` | ^8.57.0 | Code linting |
| `@typescript-eslint/parser` | ^7.0.0 | TypeScript ESLint parser |
| `@typescript-eslint/eslint-plugin` | ^7.0.0 | TypeScript ESLint rules |

---

## 3. Component Inventory

### 3.1 shadcn/ui Components

> **Note**: This project uses a fully custom design system with Tailwind CSS. No shadcn/ui components are required as all UI elements are custom-built to match the premium dark theme aesthetic.

### 3.2 Custom Components

#### Layout Components

| Component | File | Props | Description |
|-----------|------|-------|-------------|
| `App` | `App.tsx` | - | Root component, initializes Lenis, custom cursor, renders all sections |
| `Navigation` | `components/Navigation.tsx` | `scrolled: boolean` | Fixed glassmorphism nav bar with scroll-aware morph |
| `CustomCursor` | `components/CustomCursor.tsx` | - | Dual-element cursor with lerp interpolation and contextual states |
| `NoiseOverlay` | `components/NoiseOverlay.tsx` | - | Fixed SVG noise grain texture overlay |
| `AmbientOrbs` | `components/AmbientOrbs.tsx` | - | Background gradient orbs with drift animation |
| `ScrollProgress` | `components/ScrollProgress.tsx` | `progress: number` | Vertical scroll progress indicator |

#### Section Components

| Component | File | Props | Description |
|-----------|------|-------|-------------|
| `HeroSection` | `sections/HeroSection.tsx` | - | Full-screen hero with text reveal, particles, stats |
| `AboutSection` | `sections/AboutSection.tsx` | - | Split layout: profile card + bio + skills |
| `ServicesSection` | `sections/ServicesSection.tsx` | - | Bento grid of 6 service cards |
| `ProjectsSection` | `sections/ProjectsSection.tsx` | - | Horizontal scroll gallery of 3 project cards |
| `ContactSection` | `sections/ContactSection.tsx` | - | Two-column form + contact info |
| `FooterSection` | `sections/FooterSection.tsx` | - | Marquee, wordmark, copyright |

#### Reusable Components

| Component | File | Props | Description |
|-----------|------|-------|-------------|
| `SpotlightCard` | `components/SpotlightCard.tsx` | `children, className, tilt?: boolean` | Card wrapper with mouse-tracking spotlight + optional 3D tilt |
| `TextReveal` | `components/TextReveal.tsx` | `text, className, as?: 'h1'\|'h2'\|'h3'\|'p', delay?: number` | Character-by-character staggered text reveal |
| `CornerBrackets` | `components/CornerBrackets.tsx` | `visible: boolean` | Decorative L-shaped SVG brackets |
| `TechTag` | `components/TechTag.tsx` | `label: string` | Small pill tag for technology labels |
| `CountUpStat` | `components/CountUpStat.tsx` | `target: number, label: string, suffix?: string` | Animated counter with label |
| `SkillBar` | `components/SkillBar.tsx` | `label: string, percentage: number, delay?: number` | Animated horizontal skill bar with shimmer |
| `MagneticButton` | `components/MagneticButton.tsx` | `children, variant: 'primary'\|'ghost', href?: string` | Button with magnetic hover physics |
| `SectionLabel` | `components/SectionLabel.tsx` | `text: string` | Uppercase tracked label with ember color |
| `SocialIcon` | `components/SocialIcon.tsx` | `platform: 'github'\|'linkedin'\|'twitter', href: string` | Social media icon link |

#### 3D/Canvas Components

| Component | File | Props | Description |
|-----------|------|-------|-------------|
| `HeroCanvas` | `components/HeroCanvas.tsx` | - | Three.js scene: floating particles + developer figure |
| `ParticleField` | `components/ParticleField.tsx` | `count: number` | Instanced particle system with drift |

---

## 4. Animation Implementation Table

| # | Animation | Library / Addon | Implementation Approach | Complexity |
|---|-----------|-----------------|------------------------|------------|
| 1 | **Smooth Scrolling** | `lenis` + GSAP ticker | Initialize Lenis in App, sync with `gsap.ticker.add()`, `lenis.on('scroll', ScrollTrigger.update)` | Low |
| 2 | **Custom Cursor** | Custom React + RAF | `useEffect` with `mousemove` listener, lerp interpolation via `requestAnimationFrame`, CSS transitions for state changes | Medium |
| 3 | **Mouse-Tracking Spotlight** | Custom CSS + JS | CSS `::before` pseudo-element with `radial-gradient` using CSS custom properties `--mouse-x`/`--mouse-y`. JS updates properties on `mousemove` | Medium |
| 4 | **3D Tilt on Hover** | Custom React | `onMouseMove` calculates cursor position relative to card center, applies `perspective(1200px) rotateX() rotateY()` via inline style. Reset on `onMouseLeave` | Medium |
| 5 | **Character-by-Character Text Reveal** | `framer-motion` | Split text into chars, wrap each in `<span style="overflow:hidden">`. Parent `motion.div` with `staggerChildren: 0.03`. Child `motion.span` with `y: '100%' → 0` | Medium |
| 6 | **Word-by-Word Text Reveal** | `framer-motion` | Same approach as #5 but splitting by words, `staggerChildren: 0.1` | Low |
| 7 | **Scroll-Triggered Entrance** | `framer-motion` + `useInView` | `motion.div` with `initial={{ opacity: 0, y: 30 }}` `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2 }}` | Low |
| 8 | **Counter Stats (CountUp)** | `react-countup` + `useInView` | `<CountUp>` component triggered when parent enters viewport via `useInView` hook | Low |
| 9 | **Skill Bar Fill** | `framer-motion` + `useInView` | `motion.div` width animated from 0 to target%, triggered by `useInView`. Shimmer via CSS `@keyframes` on pseudo-element | Medium |
| 10 | **Horizontal Scroll (Projects)** | `gsap` + `ScrollTrigger` | Pin section container, translate inner wrapper from `x: 0` to `x: -(totalWidth - viewportWidth)` based on scroll progress | High |
| 11 | **Nav Scroll Morph** | Custom React + scroll listener | Track scroll position, toggle `scrolled` class when > 100px. CSS transitions for padding/width changes | Low |
| 12 | **Magnetic Button** | `framer-motion` | `onMouseMove` calculates offset from button center, `motion.div` with spring animation pulls button toward cursor | Medium |
| 13 | **Corner Brackets Fade** | CSS transitions | `opacity` transition on hover parent selector `.spotlight-card:hover .corner-brackets { opacity: 1 }` | Low |
| 14 | **Ambient Orb Drift** | CSS `@keyframes` | `translateX`/`translateY` keyframe animation, `20s linear infinite alternate` | Low |
| 15 | **Noise Grain Overlay** | CSS background | Fixed position div with SVG noise pattern as `background-image`, `mix-blend-mode: overlay`, low opacity | Low |
| 16 | **Marquee Scroll** | CSS `@keyframes` | `translateX(0) → translateX(-50%)` on duplicated text content, `20s linear infinite` | Low |
| 17 | **Hero Particle Background** | `@react-three/fiber` + `drei` | `<Canvas>` with `<Points>` component, custom shader material for particle drift and twinkle | High |
| 18 | **Scroll Progress Indicator** | Custom React + scroll listener | Calculate `scrollY / (docHeight - windowHeight)`, apply as `scaleY` on progress bar | Low |
| 19 | **Form Floating Labels** | CSS transitions | Input `:focus` and `:not(:placeholder-shown)` selectors move label up with `transform: translateY()` | Low |
| 20 | **Submit Button Sweep** | CSS pseudo-element | `::after` pseudo with `background: linear-gradient(90deg, transparent, rgba(255,107,53,0.3), transparent)`, `translateX(-100%) → translateX(100%)` on hover | Low |
| 21 | **Availability Pulse** | CSS `@keyframes` | `box-shadow` pulse animation, `2s ease-in-out infinite` | Low |
| 22 | **Procedural Pattern Backgrounds** | Custom SVG/CSS | CSS/SVG patterns (grid, lines, circles) generated inline, subtle animation on hover | Medium |
| 23 | **Hero 3D Character** | `@react-three/fiber` + GLTF | Load 3D model of developer, position right side, subtle idle animation (breathing/floating) | High |

---

## 5. State & Logic Plan

### 5.1 Global State (React Context)

```typescript
interface AppState {
  // Scroll
  scrollY: number;
  scrollProgress: number;
  isScrolled: boolean; // nav morph trigger

  // Cursor
  cursorState: 'default' | 'hover' | 'text' | 'view';
  cursorPosition: { x: number; y: number };

  // Sections
  activeSection: string; // for nav highlighting
}
```

### 5.2 Custom Hooks

| Hook | Purpose |
|------|---------|
| `useLenis` | Initialize and expose Lenis instance for programmatic scroll |
| `useMousePosition` | Track mouse position with optional lerp for smooth cursor |
| `useScrollProgress` | Calculate global scroll progress (0-1) |
| `useInViewAnimation` | Wrapper around framer-motion's `useInView` with default animation config |
| `useSpotlight` | Attach mousemove listener to card ref, update CSS custom properties |
| `useTilt` | Calculate 3D rotation values based on mouse position within element |

### 5.3 Data Flow

```
App (Lenis + Cursor + Scroll State)
├── Navigation (reads: isScrolled, activeSection)
├── HeroSection
│   ├── TextReveal
│   ├── HeroCanvas (3D scene)
│   └── CountUpStat ×3
├── AboutSection
│   ├── SpotlightCard (Profile)
│   ├── SkillBar ×8
│   └── CountUpStat ×4
├── ServicesSection
│   └── SpotlightCard ×6
│       ├── CornerBrackets
│       └── TechTag
├── ProjectsSection
│   └── HorizontalScroll (GSAP)
│       └── SpotlightCard ×3
├── ContactSection
│   └── ContactForm (local state)
├── FooterSection
│   └── Marquee
└── CustomCursor (reads: cursorState, cursorPosition)
```

---

## 6. Project File Structure

```
├── public/
│   ├── hero-dev.png              # 3D developer illustration (transparent)
│   ├── hero-bg.webm              # Particle background video
│   ├── hero-bg.mp4               # Particle background fallback
│   └── noise.svg                 # Noise grain SVG pattern
├── src/
│   ├── main.tsx                  # Entry point, font imports
│   ├── App.tsx                   # Root component, global providers
│   ├── index.css                 # Tailwind directives, CSS variables, global styles, keyframes
│   ├── types/
│   │   └── index.ts              # Shared TypeScript interfaces
│   ├── context/
│   │   └── AppContext.tsx         # Global state context provider
│   ├── hooks/
│   │   ├── useLenis.ts           # Lenis smooth scroll hook
│   │   ├── useMousePosition.ts   # Mouse position tracking
│   │   ├── useScrollProgress.ts  # Scroll progress calculation
│   │   ├── useSpotlight.ts       # Mouse-tracking spotlight logic
│   │   └── useTilt.ts            # 3D tilt calculation
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── FooterSection.tsx
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── NoiseOverlay.tsx
│   │   ├── AmbientOrbs.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SpotlightCard.tsx
│   │   ├── TextReveal.tsx
│   │   ├── CornerBrackets.tsx
│   │   ├── TechTag.tsx
│   │   ├── CountUpStat.tsx
│   │   ├── SkillBar.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── SocialIcon.tsx
│   │   ├── HeroCanvas.tsx
│   │   ├── ParticleField.tsx
│   │   └── ContactForm.tsx
│   └── data/
│       ├── projects.ts           # Project data array
│       ├── services.ts           # Service data array
│       └── skills.ts             # Skill bar data array
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
└── package.json
```

---

## 7. Tailwind Configuration

### Custom Theme Extensions

```javascript
// tailwind.config.js
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: '#050505',
        carbon: '#121212',
        bone: '#f5f5f5',
        ember: '#ff6b35',
        'ember-glow': '#ff8c5a',
        steel: '#8a8a8a',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '12px',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'marquee': 'marquee 20s linear infinite',
        'drift': 'drift 20s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34, 197, 94, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(34, 197, 94, 0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(30px, -20px)' },
        },
      },
    },
  },
  plugins: [],
};
```

---

## 8. Key Implementation Notes

### 8.1 Lenis + GSAP Integration

```typescript
// In App.tsx or useLenis hook
useEffect(() => {
  const lenis = new Lenis({ duration: 1.4 });
  
  lenis.on('scroll', ScrollTrigger.update);
  
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  
  gsap.ticker.lagSmoothing(0);
  
  return () => lenis.destroy();
}, []);
```

### 8.2 Custom Cursor Implementation

```typescript
// useMousePosition.ts with lerp
const useMousePosition = (lerp: number = 0.15) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMove);
    
    let raf: number;
    const animate = () => {
      setPosition(prev => ({
        x: prev.x + (target.current.x - prev.x) * lerp,
        y: prev.y + (target.current.y - prev.y) * lerp,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, [lerp]);
  
  return position;
};
```

### 8.3 Horizontal Scroll with GSAP ScrollTrigger

```typescript
// ProjectsSection.tsx
useGSAP(() => {
  const section = sectionRef.current;
  const container = containerRef.current;
  if (!section || !container) return;
  
  const scrollWidth = container.scrollWidth - window.innerWidth;
  
  gsap.to(container, {
    x: -scrollWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      pin: true,
      scrub: 1,
      end: () => `+=${scrollWidth}`,
    },
  });
}, []);
```

### 8.4 Spotlight Card Pattern

```typescript
// SpotlightCard.tsx
const SpotlightCard = ({ children, className, tilt = false }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    
    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    }
  };
  
  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    if (tilt) {
      card.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
  };
  
  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};
```

### 8.5 Performance Checklist

- [ ] Lazy load 3D canvas (React.lazy + Suspense)
- [ ] Use `will-change: transform` sparingly, only on actively animated elements
- [ ] Debounce resize handlers
- [ ] Use CSS animations for simple effects (particles via CSS when possible)
- [ ] Reserve GSAP for complex timeline sequences
- [ ] Images: Use WebP/AVIF, lazy load below-fold
- [ ] Three.js: Adaptive DPR, disable post-processing on low-end devices
- [ ] `prefers-reduced-motion`: Disable Lenis, skip animations, instant state changes

---

## 9. Responsive Strategy

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Key Responsive Changes

| Feature | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Navigation | Full pill with all links | Compressed pill | Hamburger menu |
| Hero | Side-by-side (text + visual) | Stacked | Stacked, smaller headline |
| Services Grid | 3 columns | 2 columns | 1 column |
| Projects | Horizontal scroll | Horizontal scroll | Vertical stack |
| About | Two columns | Two columns | Stacked |
| Contact | Two columns | Stacked | Stacked |
| Custom Cursor | Enabled | Enabled | Hidden |

---

## 10. Accessibility Requirements

- All animations respect `prefers-reduced-motion` media query
- Minimum touch target: 44px for all interactive elements
- Focus visible states with `outline: 2px solid #ff6b35`
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<footer>`
- Alt text on all images and 3D canvases
- ARIA labels on custom cursor (`aria-hidden="true"`)
- Form labels properly associated with inputs
- Color contrast ratio: 4.5:1 minimum for body text
- Keyboard navigation support for all interactive elements
