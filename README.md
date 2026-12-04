# Tazio Petersen — Portfolio

An interactive portfolio built around a custom 3D mechanical keyboard. The keyboard is the primary navigation: project keys lift out of the board, become project cards, and expand into full-screen editorial project pages.

**Live site:** [tazio.is-a.dev](https://tazio.is-a.dev/)

## Preview

The portfolio's visual identity combines a detailed mechanical keyboard, animated project materials, photography, an editorial About section and a small Meow Meow easter egg.

![Lineage project screenshot](static/assets/project-screenshots/lineage.png)

Project material artwork used in the interactive gallery:

| Lineage | SolGuard | Nulltrace | CineSync |
|---|---|---|---|
| ![Lineage](static/assets/project-materials/lineage.webp) | ![SolGuard](static/assets/project-materials/solguard.webp) | ![Nulltrace](static/assets/project-materials/nulltrace.webp) | ![CineSync](static/assets/project-materials/cinesync.webp) |

## Tech stack

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r128-black?logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare&logoColor=white)

- **3D:** Three.js r128, custom CAD-derived geometry, CanvasTexture materials and shader-driven lighting.
- **Frontend:** TypeScript, JavaScript modules, HTML and CSS.
- **Build:** Vite 7.
- **Testing:** Playwright, axe-core and Lighthouse CI.
- **Hosting:** Cloudflare Pages.
- **Assets:** WebP project materials, photography and Meow Meow images.

## Projects

The current exhibition contains five curated projects:

| Project | Focus | Repository |
|---|---|---|
| Lineage | Linux runtime security and eBPF | [Tazio0/lineage](https://github.com/Tazio0/lineage) |
| SolGuard | Solana transaction security | [Dev3Proj](https://github.com/layhadarries/Dev3Proj) |
| Nulltrace | Threat intelligence | [Tazio0/nulltrace](https://github.com/Tazio0/nulltrace) |
| CineSync | WebRTC and real-time applications | [Tazio0/cinesync](https://github.com/Tazio0/cinesync) |
| Avenra | Secure support workflows | [Avenra](https://github.com/layhadarries/Avenra) |

Project details and links are curated manually. The portfolio does not automatically publish every GitHub repository.

## Architecture

The intro and lightweight interactions load first. A preloaded WebP keyboard poster provides a visual fallback while Three.js and the 3D scene initialize. The original opening sequence can complete without waiting indefinitely for WebGL, and the poster crossfades to the live keyboard when its first frame is ready. About and photography interaction modules load on approach.

```mermaid
flowchart TD
  A[index.html] --> B[src/main.ts]
  B --> C[Intro / About / Meow / Photography]
  B --> D[Dynamic import: Three.js]
  D --> E[Dynamic import: 3D scene]
  E --> F[Keyboard + project extraction]
  F --> G[Project article / interactive demos]
  G --> H[About / Photography / Contact]
```

- `src/main.ts` bootstraps the page and loads the intro and lightweight interactions.
- `src/three-global.ts` exposes only the Three.js primitives required by the existing scene, allowing unused exports to be tree-shaken.
- `src/legacy/scene.js` contains the 3D keyboard, project data, interactions and project articles. It is now a Vite source module, so it is minified and loaded as a separate chunk.
- `src/legacy/intro.js`, `about.js`, `meow.js` and `photography.js` contain the corresponding page interactions.
- `src/styles.css` contains the site's styling.
- `static/assets/` contains the image assets, project materials, photography and cat images.

This independent Vite preview is the maintained candidate build. The existing portfolio repository and production deployment are separate and have not been modified.

## Run locally

Requirements: Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, normally [http://localhost:5173](http://localhost:5173).

## Build and preview

```bash
npm run typecheck
npm run build
npm run preview
```

The production site is generated in `dist/` from the source and `static/` assets. The checked-in `public/` directory is a release snapshot for the existing Cloudflare integrations.

Existing Cloudflare Pages settings remain unchanged: no build command, output directory `public`. Workers also serves `public` via `wrangler.jsonc`. For each release, run `npm ci && npm run build`, then `rsync -a --delete dist/ public/` and commit the snapshot with the source. This prevents an unbuilt source deployment and preserves existing hosting configuration.

Do not deploy the source directory directly. The root `index.html` references TypeScript modules that must be processed by Vite first.

## Performance work

The renderer remains requestAnimationFrame-driven with a 60 FPS target. The scene also:

- Measures real frame intervals separately from the clamped simulation delta.
- Adapts render resolution when frame times exceed the 16.67 ms budget.
- Caches repeated keycap geometries by physical profile.
- Decodes CAD geometry into typed float buffers instead of large intermediate JavaScript arrays.
- Yields between expensive keyboard assembly stages so the browser can paint the intro and remain responsive.
- Reuses project vectors, quaternions, screen-projection objects and DOM measurements.
- Caches project material palettes and gradients, and updates procedural material textures at 24–30 FPS independently of the 60 FPS scene target.
- Hides non-visible board internals and inactive exploded switch parts rather than submitting their geometry to the GPU.
- Displays a lightweight light/dark keyboard poster while the live scene initializes; the intro is no longer indefinitely blocked by WebGL.
- Batches intro particles by colour to reduce canvas fill operations.
- Pauses the 3D animation loop when the visitor reaches the About section or the browser tab is hidden.
- Exposes renderer counters and rolling frame-time diagnostics.

A 60 FPS target is not a guarantee on every display or device. GPU capability, browser scheduling, thermal limits and refresh rate still matter.

### Measure FPS locally

Start the dev server in one terminal, then run:

```bash
npm run benchmark:fps
```

The report includes startup performance marks and observed long tasks, average FPS, p95 frame time, percentage of frames over budget, WebGL renderer, draw calls, triangles, geometry count and texture count. For a touch-device profile use `BENCH_WIDTH=390 BENCH_HEIGHT=844 BENCH_DPR=3.5 npm run benchmark:fps`.

In Chrome DevTools, the live scene diagnostics are also available through:

```js
window.__portfolioDiagnostics()
window.__keyboardState?.()
```

## Tests and CI

```bash
npm run build
npm run test:e2e
npm run test:lighthouse
```

Playwright checks desktop and mobile layouts, project expansion, theme switching, keyboard orbit, the Konami easter egg and serious/critical WCAG violations.

Lighthouse CI audits the production preview on a mobile profile. GitHub Actions runs the build, browser tests, accessibility checks and Lighthouse on pushes and pull requests.

## SEO and analytics

The production build includes:

- Canonical URL and page description.
- Open Graph and Twitter metadata.
- Person structured data.
- `robots.txt` and `sitemap.xml`.
- Favicon and web manifest.
- Cloudflare Pages security and cache headers.
- No public production source maps.

Cloudflare Web Analytics is prepared but requires a site token from the Cloudflare dashboard. Create a Web Analytics site and set its public beacon token as `VITE_CF_WEB_ANALYTICS_TOKEN` in the Cloudflare Pages environment variables. `.env.example` documents the variable. The token is not committed to the repository, and analytics are not loaded in local development.

## Deployment boundary

The code and production build can be validated locally and in GitHub Actions. Production deployment remains a separate step; do not merge or deploy until the CI run passes and the verified static release snapshot is in `public/`.


## Production readiness and quality checks

The production build is split into a small application entry, a lazy-loaded 3D scene, and a dedicated Three.js vendor chunk. Production source maps are disabled. The 3D scene is dynamically loaded by the application bootstrap; the About and Photography modules are loaded on approach.

### Local quality checks

Run these from the project root:

```sh
npm run build
npm run test:e2e
npm run test:lighthouse
```

For a local frame-time benchmark, start the preview server in one terminal:

```sh
npm run preview -- --host 127.0.0.1 --port 4174
```

Then, in another terminal:

```sh
BENCH_URL=http://127.0.0.1:4174/ npm run benchmark:fps
```

The benchmark samples the keyboard idle state, scroll extraction, expanded project environment, and verifies that the 3D render loop pauses in the About section. It records average frame time, p95 frame time, over-budget frame percentage, GPU renderer, draw calls and triangle count. Results depend on the browser, GPU, display refresh rate and thermal conditions; the CI software-rendered benchmark is diagnostic, not a hardware performance guarantee.

### GitHub Actions

The `.github/workflows/quality.yml` workflow runs type checking, the production build, desktop/mobile Playwright tests, axe accessibility checks, a WebGL frame-time benchmark, and a mobile Lighthouse audit. Reports are uploaded as workflow artifacts.

The current working Vite project is a local testing copy and is not itself a Git checkout. To run this workflow on GitHub, these project files and the workflow must be integrated into the actual repository before pushing. The original `~/portfolio` repository has intentionally been left unchanged.

### Search indexing and social previews

The production page uses the canonical URL `https://tazio.is-a.dev/`, indexable robots metadata, `/robots.txt`, `/sitemap.xml`, Person structured data, and Open Graph/Twitter metadata. The social preview image is `/assets/og-portfolio.png` (1200 × 630).

After deployment, verify the public URLs:
- `https://tazio.is-a.dev/robots.txt`
- `https://tazio.is-a.dev/sitemap.xml`
- `https://tazio.is-a.dev/assets/og-portfolio.png`

### Cloudflare Web Analytics

The analytics loader is implemented but remains disabled until a Cloudflare Web Analytics beacon token is supplied. Create/enable a Web Analytics site in Cloudflare, copy its public beacon token, and place it in the local `.env` file:

```sh
VITE_CF_WEB_ANALYTICS_TOKEN=your_public_beacon_token
```

Restart the dev server or rebuild after setting the token. Do not commit `.env`; it is ignored by Git. The example variable is documented in `.env.example`. Analytics are intentionally not activated with a made-up token.


### Local performance baseline (4 Dec 2026)

Hardware observed by the browser benchmark: Intel UHD Graphics 620, desktop viewport 1440 × 900.

- Keyboard idle: approximately 54–60 FPS across repeat runs; GPU load and browser scheduling vary.
- Project extraction: approximately 59–60 FPS.
- Expanded project: approximately 60 FPS.
- Mobile emulation at 390 × 844: 59.3 FPS idle, 60 FPS during extraction and expanded project.
- About-section render pause: confirmed; frame counter remains stationary.
- Playwright: 17 passed, 3 intentionally skipped (desktop-only/mobile-only checks).
- Latest pre-final-change Lighthouse mobile: Performance 0.74, Accessibility 1.00, Best Practices 1.00, SEO 1.00.
- Lighthouse metrics: FCP 0.2 s, LCP 0.2 s, TBT 1,530 ms, CLS 0.
- This audit used the configured local mobile viewport and provided throttling; it is not a standard simulated slow-network mobile result.

The Lighthouse result shows that initial 3D scene startup remains the largest performance opportunity. A 1.32-second main-thread task was observed in this baseline. The poster improves first paint but does not remove the cost of constructing the live scene. The render loop is smooth once the scene is active, but the browser still spends substantial time constructing the initial 3D scene. Do not interpret the 60 FPS target as a guarantee on every frame or device.


### Final startup verification (4 Dec 2026)

- TypeScript and production build: passed.
- Playwright: 18 passed, four intentionally skipped, no failures; includes a delayed-renderer regression test.
- Lighthouse local mobile profile: performance 75, accessibility 100, best practices 100, SEO 100.
- FCP 0.2 s, LCP 0.2 s, TBT 1,420 ms, CLS 0, speed index 0.6 s. All configured assertions passed.
- The remaining startup main-thread task (~1.22 s in this run) is not resolved. The poster prevents an indefinite intro wait but does not eliminate the WebGL construction cost.
- No GitHub CI run or deployment has been performed for this independent preview.

- Final high-DPI touch-emulation benchmark (390 × 844, DPR 3.5, Intel UHD 620): 57.8 FPS idle, 60 FPS extraction, 60 FPS expanded project; p95 frame time 16.8 ms in all phases. First live frame at 2.168 s and intro complete at 4.595 s. About render pause confirmed and no browser exceptions. This is desktop hardware emulation, not a physical mobile test.
