# Tazio Petersen — Portfolio

A minimalist, framework-free developer portfolio with two ways to explore selected work: **The Index**, an accessible project directory, and **The Experience**, a Three.js mechanical-keyboard interface.

Live site: https://portfolio.petersentazio.workers.dev/

## Architecture

```text
public/
  index.html                  Semantic HTML, routing shell and sharing metadata
  styles.css                  Responsive layout, design tokens and 2D fallback
  projects.js                 Curated project content, architecture and colours
  app.js                      Navigation, project articles, contact and UI state
  keyboard.js                 3D geometry, camera, audio and interaction engine
  vendor/
    three-r128.min.js         Exact pinned upstream Three.js r128 distribution
    three-LICENSE.txt         MIT license for the vendored dependency
  favicon.svg
  social-preview.png
  Tazio_Petersen_Technical_CV.pdf
wrangler.jsonc                Cloudflare Workers static asset configuration
```

No bundler, database, package installation or API credentials are required. Three.js is loaded only when the Experience is opened. Its version is pinned and its bytes are checked using Subresource Integrity. The animation loop runs only while the Experience is visible; tab visibility and navigation pause it. The 2D fallback retains project navigation and switch inspection if WebGL or Three.js is unavailable. GitHub metadata is requested for accessible public repositories and degrades gracefully if unavailable. Example terminal outputs are local simulations, not live services.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000 --directory public
```

Open http://localhost:8000/. Use a local server rather than opening the HTML directly because the site loads separate assets.

## Interactions

- The Index: browse project entries and read technical articles.
- The Experience: orbit, pan, zoom, select project-labelled keys, inspect switch layers, and return to the keyboard.
- Reset view, auto-rotate and optional mechanical audio are provided in the Experience.
- Keyboard navigation, reduced-motion preferences and a 2D fallback are supported.
- Hidden interactions are intentionally not documented here.

## Add a project manually

Edit `public/projects.js`. Choose an unused letter key (e.g. `KeyW`); keep the key code and `key` property consistent.

1. Add the project to `PROJECTS` with its unique two-digit number, name, category, overview, stack, engineering contribution and repository URL.
2. Add a matching entry to `PROJECT_DETAILS` with architecture flow, engineering notes, and optional public repository slug (`repo: 'owner/name'`) and evidence URL.
3. Add a matching `PROJECT_EDITORIAL` entry with project type and problem/approach.
4. Optionally add a Chroma accent in `PROJECT_COLOURS` and shorter directory text in `directorySummaries`.

Both views, the project count and project-key legend use the curated data automatically. Existing keyboard letters have reserved interactions; do not replace existing project mappings or special-key behaviour. Mark private repositories with `privateRepo: true`; publish only information that is safe to disclose.

## Deploy

- **Cloudflare Workers:** use `npx wrangler deploy`. The existing Wrangler configuration serves `public/`.
- **Cloudflare Pages:** framework preset None, no build command, output directory `public`, production branch `main`.
- On the configured Git integrations, pushing to `main` triggers redeployment. Update the canonical URL and all absolute sharing URLs in `index.html` if the preferred production domain changes.

## Dependency maintenance

Three.js r128 is intentionally retained for compatibility with the current CAD geometry, colour management and renderer. Upgrading to a current release is a separate migration requiring visual and interaction regression tests; newer releases remove the legacy global build and change renderer APIs. To replace the vendor asset, verify the exact upstream release, preserve the MIT license, update `THREE_ASSET.integrity` and the revision check in `app.js`, and test both routes, camera, project extraction, Chroma and WebGL fallback.

## Credits

Three.js — MIT, upstream release r128. The KICK75-inspired keyboard and magnetic switch visualisation are portfolio representations, with CAD-derived exterior geometry and reconstructed internal parts. The website has no affiliation with the keyboard or switch manufacturers.
