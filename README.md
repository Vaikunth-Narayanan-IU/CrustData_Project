# Crustdata Intelligence Layer Demo

An immersive, narrative-driven product prototype showcasing **Crustdata as the intelligence layer for AI agents** in sales, recruiting, and investment workflows.

This is a cinematic, single-page experience designed to communicate the shift from stale, point-and-click data tooling to real-time, source-of-truth intelligence infrastructure for autonomous agents.

## Features

- Motion-rich hero and visual product story
- Problem-to-solution transformation flow (old stack vs. Crustdata model)
- Interactive use-case paths:
  - AI SDR
  - AI Recruiter
  - AI Investor
- Animated platform architecture section
- Live intelligence simulation with:
  - freshness timestamps
  - confidence labels
  - source badges
  - priority scoring
  - downstream action generation
- Responsive premium UI optimized for desktop with mobile support

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Serve (static production server)
- Local mock data layer (no required API keys)

## Project Structure

```text
crustdata-intelligence-layer/
  public/
  src/
    components/
      layout/
      sections/
      ui/
      visuals/
    data/
    lib/
    types/
    App.tsx
    main.tsx
    index.css
  .env.example
  .gitignore
  package.json
  render.yaml
  vite.config.ts
  README.md
```

## Run Locally

Prerequisites:

- Node.js 20+
- npm 10+

Install dependencies:

```bash
npm install
```

Run in development:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run production server:

```bash
npm start
```

Optional preview command:

```bash
npm run preview
```

## Deploy on Render

This repository includes a `render.yaml` for Render Blueprint deployment.

### Option A: Blueprint Deploy (recommended)

1. Push the repository to GitHub.
2. In Render, click **New +** -> **Blueprint**.
3. Select this repository.
4. Render will apply `render.yaml` automatically.

### Option B: Manual Render Setup (Web Service)

- Environment: `Node`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Node Version: `20`

The production app is served from `dist` via `serve`, which avoids Vite preview host restrictions in Render runtime.

## Environment Variables

The demo runs out of the box with no required secrets.

Optional:

- `VITE_APP_ENV=production`

## Screenshots

- `docs/screenshots/hero.png` (placeholder)
- `docs/screenshots/use-cases.png` (placeholder)
- `docs/screenshots/live-simulation.png` (placeholder)

## Notes

- All intelligence events and metrics are realistic mock data for demonstration.
- The experience is intentionally tailored to Crustdata's positioning: trusted, fresh, structured intelligence for AI-native workflows.

## Author

Vaikunth Narayanan
