# Tradisc Promotional Video — Remotion Project

## Quick Start on Windows

### 1. Prerequisites
- Install [Node.js LTS](https://nodejs.org) (v18 or v20 recommended)

### 2. Install dependencies
Open PowerShell or Command Prompt in this folder:
```powershell
npm install
```
Remotion will automatically download Chrome Headless Shell on first run.

### 3. Preview in browser (Remotion Studio)
```powershell
npm run studio
```
Open http://localhost:3000 — you'll see all 4 scenes with a timeline scrubber.

### 4. Render individual scenes to MP4
```powershell
npm run render:01   # Brand Intro      → animations/01-brand-intro/out.mp4
npm run render:02   # Cultural Heritage → animations/02-cultural-heritage/out.mp4
npm run render:03   # Stats Counter    → animations/03-stats-counter/out.mp4
npm run render:04   # Call to Action   → animations/04-call-to-action/out.mp4
```

### 5. Render all scenes at once
```powershell
npm run render:all
```

---

## Project Structure
```
tradisc-video/
├── src/
│   ├── index.ts              ← Registers all compositions
│   ├── BrandIntro.tsx        ← Scene 01: Logo reveal (3s)
│   ├── CulturalHeritage.tsx  ← Scene 02: Savanna hero (4s)
│   ├── StatsCounter.tsx      ← Scene 03: Animated stats (4s)
│   └── CallToAction.tsx      ← Scene 04: CTA + URL (3s)
├── prompts/scene/            ← Detailed prompt for each scene
├── animations/               ← Rendered MP4s go here
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

## Brand Colors
| Color  | Hex       | Usage               |
|--------|-----------|---------------------|
| Teal   | #0FA3B1   | Logo, accents, cards |
| Orange | #F5A623   | Taglines, badges, CTA|
| Blue   | #1A73E8   | (reserved for links) |
| Dark   | #0a1628   | Backgrounds          |

## To Edit a Scene
1. Open the `.tsx` file in `src/`
2. Run `npm run studio` to preview live changes
3. Re-render when satisfied
