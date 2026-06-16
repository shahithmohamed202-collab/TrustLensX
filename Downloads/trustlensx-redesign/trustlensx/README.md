# TrustLens X — UI/UX Redesign

A complete cinematic, glassmorphic frontend redesign for the TrustLens X cybersecurity SaaS platform. Built with **React + Vite**, **Framer Motion**, **React Router**, and **Lucide Icons** — exactly as specified in the original stack. No backend logic was touched; every module is preserved and re-skinned.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → /dist
npm run preview   # preview the production build
```

## Design system

All design tokens live in `src/styles/globals.css` as CSS custom properties, so the whole theme can be retuned from one file.

| Token | Value | Use |
|---|---|---|
| `--bg-primary` | `#050816` | App background |
| `--bg-secondary` | `#0B1220` | Sidebar / navbar surfaces |
| `--card-bg` | `rgba(17,24,39,0.65)` | Glass card fill |
| `--cyan` | `#00F5FF` | Primary accent, links, focus |
| `--purple` | `#7C3AED` | Secondary accent |
| `--pink` | `#EC4899` | Deepfake module accent |
| `--success` | `#10B981` | Safe / passed states |
| `--warning` | `#F59E0B` | Medium risk states |
| `--danger` | `#EF4444` | High risk states |

Typography is **Inter** (300–900 weights), loaded via Google Fonts in `globals.css`. Headings use large, tight letter-spacing with gradient or glow treatments for cinematic emphasis; body copy stays at low-opacity white for hierarchy.

## Folder structure

```
trustlensx/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # React root
    ├── App.jsx                   # Shell: sidebar + navbar + page router
    ├── styles/
    │   └── globals.css           # Design tokens, resets, keyframes
    ├── components/
    │   ├── layout/
    │   │   ├── AnimatedBackground.jsx   # Canvas neural-network particles
    │   │   ├── Sidebar.jsx              # Glass floating nav + mobile drawer
    │   │   └── Navbar.jsx               # Search, live threat counter, alerts
    │   ├── dashboard/
    │   │   ├── ThreatRadar.jsx          # Animated radar sweep + blips
    │   │   └── RecentScans.jsx          # Scan history list
    │   └── ui/
    │       └── index.jsx                # GlassCard, StatCard, CyberButton,
    │                                     # RiskBadge, ScoreRing, ProgressBar,
    │                                     # SectionHeader, Divider
    └── pages/
        ├── Dashboard.jsx          # Hero, stat cards, radar, recent scans
        ├── URLDetector.jsx        # Cyber terminal scan UI
        ├── DeepfakeDetector.jsx   # Upload zone + analysis engine
        └── OtherPages.jsx         # JobDetector, TrustPassport,
                                    # ScamTimeline, AIAssistant, Analytics
```

## Module-by-module notes

**Dashboard** — Cinematic hero with gradient "TrustLens X" wordmark, animated subtitle, and `Run Scan` / `Generate Passport` CTAs. Four stat cards (Trust Score, Total Scans, Threats Blocked, AI Accuracy) animate in with glowing tabular-number values and trend badges. The Threat Radar renders on a `<canvas>` with a rotating sweep, concentric rings, and color-coded threat blips. Recent Scans lists items with risk badges and staggered entrance animation. Quick-action tiles deep-link into each module.

**URL Detector** — A terminal-styled scan log streams step-by-step analysis text (domain resolution, SSL, DNS, phishing patterns, AI model, trust score), backed by a progress bar. Results render in a side panel with an animated `ScoreRing`, indicator bars (phishing/malware/redirects), and pass/fail checks for SSL, domain age, and reputation.

**Job Detector** — A form for title, company, salary, and recruiter contact feeds a fraud-risk `ScoreRing` plus four suspicious-indicator progress bars (salary, description, contact, company presence), each flagged with a check or warning icon.

**Deepfake Detector** — A drag-and-drop / click-to-upload zone with image preview and a floating-icon idle animation. Running analysis steps through "Analyzing Neural Patterns…", "Checking Facial Consistency…", "Inspecting Metadata…", "Authenticity Engine Running…" with per-step spinners, then reveals a verdict card with a circular deepfake score, confidence/consistency/authenticity bars, and metadata/blink-pattern checks.

**Trust Passport** — A generation screen leads to a passport card showing trust score, scan count, and threats-blocked stats, a checklist of verification categories, a QR-code placeholder with a passport ID, and an "Export PDF Passport" action.

**Scam Timeline** — A vertical glowing-node timeline connects color-coded event cards (phishing, fake job, deepfake, safe scan, social engineering, malware) with timestamps and risk badges, animating in sequence.

**AI Assistant** — A ChatGPT-style panel with gradient user bubbles, AI bubbles with an avatar, an animated three-dot typing indicator, quick-reply chips, and a message composer.

**Analytics** — Stat cards plus an animated monthly bar chart (color-coded by severity) and a threat-category breakdown with progress bars.

## Motion & responsiveness

Framer Motion drives page transitions (`AnimatePresence` fade/slide in `App.jsx`), card hover lifts, staggered list entrances, counter/score animations, and the sidebar's active-route indicator (`layoutId`). The canvas background and radar use `requestAnimationFrame` loops and respect `prefers-reduced-motion` via the global stylesheet.

Layout is responsive via CSS grid with `auto-fit`/`minmax` and per-page breakpoints at `900px`; below `768px` the sidebar becomes a slide-in drawer (triggered from the navbar's menu button) and the main content collapses to a single column.

## Wiring up your existing backend

Every page is currently self-contained with mock data and simulated scan delays so the UI can be demoed standalone. To connect to your FastAPI backend:

1. Replace the `setTimeout`/`Math.random()` simulation blocks in `URLDetector.jsx`, `DeepfakeDetector.jsx`, and `OtherPages.jsx` (`JobDetector`, `TrustPassport`) with `fetch`/`axios` calls to your existing endpoints.
2. Keep the same state shape (`result` objects) so the result panels render unchanged — just populate them from your API responses instead of mock generators.
3. `Sidebar.jsx` and `App.jsx` use a simple string-based router (`activePage` state) rather than `react-router-dom` paths for simplicity; swap in `<Routes>`/`<Route>` if you need deep-linkable URLs — `react-router-dom` is already in `package.json`.
