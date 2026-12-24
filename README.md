# ORCAS Portfolio (`orcas-portfolio`)

[![Astro 7](https://img.shields.io/badge/Astro-7.2-BC52EE.svg)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6.svg)](https://www.typescriptlang.org/)
[![Live Site](https://img.shields.io/badge/live-orcas--portfolio.vercel.app-00d4ff.svg)](https://orcas-portfolio.vercel.app)

Personal and professional portfolio for **Fenil Modi** — showcasing [ORCAS](https://github.com/fenilmodi823/orcas) (Orbital Risk and Conjunction Assessment System), published IEEE ICSSIT 2026 research, supporting software projects, and downloadable Résumé/CV documents.

- **Live portfolio:** <https://orcas-portfolio.vercel.app>
- **Live ORCAS simulation:** <https://orcas-simulation.vercel.app>

---

## Overview & Key Features

- **Zero-framework static Astro architecture:** Built with Astro 7.2 static output (`dist/`), TypeScript, and vanilla browser scripts with zero heavy client UI framework overhead.
- **Shared Liquid Glass design system:** Mirrors `orcas/frontend/src/styles/tokens.css` (concentric `--radius-panel` / `--radius-control` geometry, dark frosted surfaces, semantic tokens) enforced automatically by `src/site/ui-surface-contract.test.ts`.
- **ORCAS case study & live simulation window:** Embeds an interactive ORCAS simulation preview directly on `/` and `/projects/orcas` (with responsive fallback poster/link on phones) alongside verified screening figures and real captures.
- **Interactive Keplerian Plate 01 footer:** Custom SVG orbital shell diagram (`LEO`, `MEO`, `GEO`, `FAN` filters) paired with a flush-bottom magnetic dot-matrix `ORCAS` canvas and reduced-motion support.
- **Repository & README integration:** Live GitHub repository metadata fetcher (`src/lib/github.ts`) with an honest, explicitly labelled offline snapshot fallback, paired with an XSS-safe Markdown renderer (`src/lib/markdown.ts`) and modal overlay (`src/components/Overlay.astro`).

---

## Tech Stack

- **Framework & Build:** Astro `7.2`, `@astrojs/sitemap`, TypeScript (`5.7`), Vite (via Astro)
- **Testing & Checks:** Vitest (`3.0`), `astro check`, automated UI surface & route contract tests (`src/site/*.test.ts`, `src/lib/*.test.ts`)
- **Hosting:** Vercel static deployment

---

## Project Structure

```text
orcas-portfolio/
├── public/
│   ├── brand/           # SVG/PNG brand assets & OG card
│   ├── files/           # Fenil_Modi_Resume.pdf & Fenil_Modi_CV.pdf
│   └── fonts/           # Self-hosted Archivo & JetBrains Mono woff2
├── src/
│   ├── assets/captures/ # Verified ORCAS screenshots & capture metadata
│   ├── components/      # Nav, Dock, Plate, SimulationPreview, WorkIndex, RepoGrid, Overlay
│   ├── data/            # Structured site content (work, proofs, research, skills, timeline, links)
│   ├── layouts/         # BaseLayout.astro
│   ├── lib/             # GitHub API + offline snapshot, XSS-safe Markdown renderer, intro timeline
│   ├── pages/           # /, /projects, /projects/orcas, /research, /cv, /404
│   ├── site/            # Automated build, DOM, and UI surface contract tests
│   └── styles/          # Shared tokens.css + component stylesheets
└── astro.config.mjs
```

---

## Local Development

**Prerequisites:** Node.js 18+ and npm.

```bash
git clone https://github.com/fenilmodi823/orcas-portfolio.git
cd orcas-portfolio
npm install
npm run dev
```

### Verification Commands

```bash
npm run check   # Astro & TypeScript diagnostics
npm run build   # Static build -> dist/
npm test        # Vitest unit & site-contract suite
npm run verify  # Runs check, build, and test sequentially
```

---

## Links

- **Portfolio:** <https://orcas-portfolio.vercel.app>
- **ORCAS Simulation:** <https://orcas-simulation.vercel.app>
- **ORCID:** <https://orcid.org/0009-0006-3359-8792>
- **GitHub:** <https://github.com/fenilmodi823>
