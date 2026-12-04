<div align="center">

# Tazio Petersen — Portfolio

**I take things apart to see how they work.**

An interactive software engineering portfolio built around a custom 3D mechanical keyboard.

[Explore the live portfolio](https://tazio.is-a.dev/) · [GitHub profile](https://github.com/Tazio0)

[![Portfolio quality checks](https://github.com/Tazio0/portfolio/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/Tazio0/portfolio/actions/workflows/quality.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r128-222222?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Cloudflare](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)

<a href="https://tazio.is-a.dev/"><img src="docs/screenshots/keyboard-light.jpg" alt="Live portfolio showing the interactive 3D mechanical keyboard in light mode" width="100%"></a>

</div>

## The experience

Instead of a conventional project list, the keyboard is the interface. Explore the board, discover the six highlighted project keys, and follow each key as it lifts out of the keyboard into the project exhibition. Open a project to inspect its engineering decisions, stack, architecture and available evidence.

| Light mode | Dark mode |
| :---: | :---: |
| ![Light keyboard](docs/screenshots/keyboard-light.jpg) | ![Dark keyboard](docs/screenshots/keyboard-dark.jpg) |

<table><tr><td width="68%"><img src="docs/screenshots/forge-project.jpg" alt="Forge project opened in the portfolio"><br><sub>Forge — expanded project experience</sub></td><td width="32%"><img src="docs/screenshots/mobile.jpg" alt="Mobile viewport of the live keyboard portfolio"><br><sub>Mobile viewport</sub></td></tr></table>

Screenshots captured from the live portfolio on 4 December 2026. The mobile screenshot uses browser touch-device emulation.

- Real-time 3D keyboard orbit and interactive key selection.
- Six curated projects, animated materials and full-screen engineering case studies.
- Responsive desktop and touch layouts; accessible HTML keyboard when WebGL is unavailable.
- Light mode on first visit, with an optional dark theme that remembers explicit choices.
- Photography, About, contact links and a few hidden interactions.

## Selected projects

| Key | Project | What it explores |
| :---: | --- | --- |
| L | [Lineage](https://github.com/Tazio0/lineage) | Linux runtime security using eBPF process execution events and explainable detection rules. |
| S | [SolGuard](https://github.com/layhadarries/Dev3Proj/tree/main) | Intent-aware Solana Devnet transaction verification before signing and submission. |
| N | [Nulltrace](https://github.com/Tazio0/nulltrace) | Threat intelligence dashboard, public feed ingestion and investigation workflows. |
| C | [CineSync](https://github.com/Tazio0/cinesync) | WebRTC screen sharing, synchronized playback and connection diagnostics. |
| A | [Avenra](https://github.com/layhadarries/Avenra) | Collaborative safety-support prototype with consent-aware backend workflows. |
| F | Forge | Local-first fitness application with guided workouts, logging, progress analytics and a consistency calendar. Private repository; public multi-account hosting remains under development. |

The portfolio is manually curated rather than a mirror of every GitHub repository. Each case study distinguishes the implemented work from future plans.

## Built with

| Layer | Technology |
| --- | --- |
| Interface | HTML, CSS, TypeScript, JavaScript |
| Rendering | Three.js r128, WebGL, CanvasTexture, custom geometry |
| Build | Vite 7, Node.js 22, npm |
| Quality | Playwright, axe-core, Lighthouse CI, GitHub Actions |
| Delivery | Cloudflare Pages; Workers branch previews |

## Architecture

```mermaid
flowchart TD
    A[index.html] --> B[src/main.ts]
    B --> C[Intro and lightweight interactions]
    B --> D[Lazy Three.js vendor chunk]
    D --> E[Interactive keyboard scene]
    E --> F[Project extraction and case studies]
    E --> G[Accessible HTML fallback]
    B --> H[About and photography on approach]
```

```text
src/
  main.ts                Application bootstrap
  three-global.ts        Three.js imports
  styles.css             Layout, themes and transitions
  legacy/                Keyboard scene, intro, gallery interactions
static/                  Source images, metadata and static resources
public/                  Checked-in production build snapshot
docs/screenshots/         Current README previews
scripts/                 Frame-time benchmark
tests/e2e/                Browser regression tests
.github/workflows/       Continuous integration
```

The intro and preloaded keyboard poster give visitors a lightweight first view while the 3D scene initializes. The renderer adapts its resolution to frame times, reuses geometry and material resources, and pauses when the visitor leaves the interactive section or hides the tab. The scene targets 60 FPS; actual performance depends on the device and browser. When WebGL is unavailable, the alternative HTML controls remain usable.

## Development

Requires Node.js 22 and npm.

```bash
git clone https://github.com/Tazio0/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production preview:

```bash
npm run build
npm run preview
```

## Quality checks

```bash
npx playwright install --with-deps chromium
npm run test:e2e
npm run test:lighthouse
```

GitHub Actions verifies the production build, desktop and mobile interactions, theme defaults, accessibility (including no-WebGL fallback), frame-time benchmark and mobile Lighthouse audit. Test and audit reports are retained as workflow artifacts. Lighthouse and software-rendered benchmarks do not guarantee physical-device performance.

To measure the interactive scene locally, start the preview server and run:

```bash
BENCH_URL=http://localhost:4173/ npm run benchmark:fps
```

## Deployment

The live custom domain is hosted on Cloudflare Pages. GitHub's `main` branch is the production source. Cloudflare Workers also creates branch previews using `wrangler.jsonc`.

Vite produces `dist/`; the committed `public/` directory is the deployment snapshot used by both existing Cloudflare integrations. Pages uses `public` as its output directory without a separate build command.

When application code or static assets change:

```bash
npm ci
npm run build
rsync -a --delete dist/ public/
diff -qr dist public
```

Commit the source and synchronized release snapshot together. CI rejects differences between `dist/` and `public/`. Merge only after the quality and Cloudflare checks pass, then verify the public domain. The rollback tag is retained independently of experimental branches.

The site includes canonical and social metadata, a sitemap, robots directives and a web manifest. Cloudflare Web Analytics is prepared through `VITE_CF_WEB_ANALYTICS_TOKEN` in `.env.example`; it is not enabled without a real site token or Cloudflare-managed injection. For the checked-in snapshot, supply the public token when building locally before synchronizing `public/`.

---

<div align="center">

[Portfolio](https://tazio.is-a.dev/) · [GitHub](https://github.com/Tazio0)

</div>
