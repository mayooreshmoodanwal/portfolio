# Portfolio Website — Ayush Kumar Singh

A single-page, hand-coded portfolio website that presents Ayush as a **builder, founder, and AI engineer**. No framework — just HTML, CSS, and JavaScript, inspired by the two reference sites' philosophies:

- **Pedro Belleza**: Time-travel narrative, era-based sections, CRT/retro effects, hidden easter eggs, immersive storytelling
- **Craft Wild**: Minimal pixel-grid aesthetic, stepped animations, springy carousels, editorial sections, pixel-art UI elements

## Design Concept: "Terminal to Tomorrow"

The portfolio will be a journey through **4 dimensions of Ayush's identity**, each presented as a distinct visual "zone" the user scrolls through — blending a dark cyber-terminal aesthetic with modern glassmorphism. The entire page feels like booting up a futuristic OS.

### Visual Zones (scroll-driven):
1. **Boot Sequence Hero** — A terminal-style boot animation reveals Ayush's name, title, and a tagline. CRT scanline overlay, typed text effect, glowing green/cyan text on black.
2. **About / Identity** — Glassmorphic card with aurora gradient background, smooth fade-in on scroll. Key stats (skills, location, education) in a pixel-grid layout.
3. **Projects Showcase** — Horizontal scrolling carousel (inspired by Craft Wild), with interactive project cards that tilt on hover (3D perspective). Each card has a terminal-style header bar.
4. **Skills & Experience** — Animated radial/donut charts or pixel-art skill bars, with staggered reveal animations.
5. **Contact / CTA** — A "command prompt" style contact section where the user can "type" to reach Ayush. Links to social profiles.

### Key Features:
- **Custom cursor** — A pulsing dot that leaves a brief trail, changes shape on interactive elements
- **Particle constellation background** — Subtle animated dots connected by lines, reacting to mouse movement
- **Scroll-driven animations** — Using modern CSS `animation-timeline: scroll()` for parallax and reveal effects
- **Easter eggs** — Console message, Konami code trigger, hidden terminal commands
- **Dark/light mode toggle** — Styled as a terminal switch
- **Responsive** — Fluid typography with `clamp()`, mobile-first layout
- **Sound design** — Optional subtle keystroke sounds on the terminal sections (muted by default)

## Proposed Changes

### Core Files

#### [NEW] [index.html](file:///Users/ayushkumarsingh/portfolio/index.html)
The single HTML file containing the full portfolio structure with semantic sections:
- `<header>` — Navigation bar with glitch logo + section links
- `<section id="hero">` — Boot sequence / terminal hero
- `<section id="about">` — Glassmorphic identity card
- `<section id="projects">` — Horizontal carousel of project cards
- `<section id="skills">` — Animated skill visualization
- `<section id="experience">` — Timeline of achievements
- `<section id="contact">` — Terminal-style contact prompt
- `<footer>` — Credits and easter egg hint

Includes proper SEO meta tags, Open Graph, structured data (JSON-LD).

---

#### [NEW] [style.css](file:///Users/ayushkumarsingh/portfolio/style.css)
Complete design system and styles:
- CSS custom properties for the color palette (neon cyan, aurora purple, terminal green)
- Typography system using **Space Grotesk** (headings) and **JetBrains Mono** (code/terminal)
- CRT scanline overlay effect via `::after` pseudo-elements
- Glassmorphism cards with `backdrop-filter: blur()`
- Pixel-stepped clip-paths for buttons (inspired by Craft Wild)
- Scroll-driven animations for section reveals
- Custom scrollbar styling
- `prefers-reduced-motion` support
- Responsive breakpoints

---

#### [NEW] [script.js](file:///Users/ayushkumarsingh/portfolio/script.js)
Interactive logic:
- **Boot sequence**: Typed text animation on page load
- **Particle system**: Canvas-based constellation background
- **Project carousel**: Drag/swipe horizontal scrolling
- **Scroll reveals**: IntersectionObserver-based staggered animations
- **Custom cursor**: Follows mouse with smooth interpolation
- **Easter eggs**: Console greeting, Konami code detector
- **Theme toggle**: Dark/light mode with localStorage persistence
- **Terminal contact form**: Simulated command-line interface for contact
- **Smooth section navigation**

## Verification Plan

### Manual Verification
- Open `index.html` in browser via local dev server
- Test all scroll animations and section transitions
- Verify responsive layout on mobile viewports
- Test dark/light mode toggle
- Check console for easter egg message
- Verify all links and interactive elements
