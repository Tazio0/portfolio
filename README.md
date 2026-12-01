
<div align="center">

# Portfolio.

**SOFTWARE · SYSTEMS · DESIGN**

Two perspectives. The same body of work.

[tazio.is-a.dev](https://tazio.is-a.dev/)

<br>

![HTML5](https://img.shields.io/badge/HTML5-D9CEC5?style=flat-square&logo=html5&logoColor=2B2723)
![CSS3](https://img.shields.io/badge/CSS3-D9CEC5?style=flat-square&logo=css&logoColor=2B2723)
![JavaScript](https://img.shields.io/badge/JavaScript-D9CEC5?style=flat-square&logo=javascript&logoColor=2B2723)
![Three.js](https://img.shields.io/badge/Three.js-D9CEC5?style=flat-square&logo=threedotjs&logoColor=2B2723)
![Cloudflare](https://img.shields.io/badge/Cloudflare-D9CEC5?style=flat-square&logo=cloudflare&logoColor=2B2723)

</div>

---

## The concept

I wanted to build a portfolio that felt like my own.

Rather than treating a mechanical keyboard as a visual theme, I decided to make it the actual interface for exploring my work. The result brings together two of my interests: software engineering and mechanical keyboards.

Built from scratch using HTML, CSS, JavaScript and Three.js, without a frontend framework.

## Two perspectives

### The Index

A straightforward overview of my selected projects, their technical foundations, architecture and engineering contributions.

<!-- Add a screenshot of The Index here. -->

### The Experience

An interactive 3D mechanical keyboard inspired by the KICK75.

Each highlighted key represents a project. Selecting a key reveals an exploded mechanical switch, with its individual components representing different aspects of the project.

The keyboard supports free camera movement, zooming, panning and synthesised mechanical audio.

<!-- Add a screenshot of The Experience here. -->

## Engineering

The visual experience is only one part of the project. Considerable attention has also been given to performance, accessibility and maintainability.

| Component | Implementation |
| :--- | :--- |
| Rendering | Three.js and WebGL |
| Geometry | Procedural geometry and CAD-derived switch components |
| Audio | Web Audio API |
| Animations | Frame-independent movement and smooth transitions |
| Performance | Lazy-loaded 3D engine and visibility-aware rendering |
| Accessibility | Keyboard navigation and reduced-motion support |
| Compatibility | Interactive 2D fallback |
| Project data | Centralised, manually curated catalogue |
| Dependencies | Locally hosted and integrity-verified Three.js |
| Deployment | Cloudflare |

The 3D rendering loop pauses when the visitor leaves The Experience or switches browser tabs. Both portfolio modes share the same project data, keeping the content consistent without duplicating maintenance.

## Selected work

| Project | Focus |
| :--- | :--- |
| Lineage | Linux runtime security and process monitoring |
| SolGuard | Intent-aware Solana transaction verification |
| Nulltrace | Threat intelligence and data visualisation |
| CineSync | Real-time screen sharing and synchronisation |
| Avenra | Secure support systems and backend engineering |

Further technical details, architecture diagrams and repository links are available within the portfolio.

## Getting started

No build system, database or API credentials are required to run the portfolio locally.

```bash
git clone https://github.com/Tazio0/portfolio.git
cd portfolio
python3 -m http.server 8000 --directory public
```

Open `http://localhost:8000` in your browser.

---

<details>
<summary><strong>Repository structure</strong></summary>

<br>

```text
portfolio/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── projects.js
│   ├── keyboard.js
│   ├── favicon.svg
│   ├── social-preview.png
│   ├── Tazio_Petersen_CV.pdf
│   └── vendor/
│       ├── three-r128.min.js
│       └── three-LICENSE.txt
├── wrangler.jsonc
└── README.md
```

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic markup and metadata |
| `styles.css` | Design system, responsive layouts and visual styling |
| `app.js` | Routing, interactions and application state |
| `projects.js` | Project content and technical documentation |
| `keyboard.js` | 3D geometry, rendering, camera and audio |
| `vendor/` | Locally hosted dependencies |
| `wrangler.jsonc` | Cloudflare deployment configuration |

</details>

<details>
<summary><strong>Adding a project</strong></summary>

<br>

Projects are manually curated through `public/projects.js`.

Choose an unused keyboard letter and add the relevant project information to:

- `PROJECTS`
- `PROJECT_DETAILS`
- `PROJECT_EDITORIAL`
- `PROJECT_COLOURS` (optional)
- `directorySummaries` (optional)

The Index, project counter, keyboard assignments and project articles are generated from the central project catalogue.

Private repositories can be marked with `privateRepo: true`.

</details>

<details>
<summary><strong>Performance and compatibility</strong></summary>

<br>

Three.js is loaded only when The Experience is opened.

The animation lifecycle is managed according to the active portfolio route and browser tab visibility, preventing unnecessary background rendering.

When WebGL or Three.js is unavailable, the application provides an interactive 2D fallback that retains access to project information.

Public GitHub repository metadata is retrieved when available and degrades gracefully when requests fail.

Reduced-motion preferences are respected throughout the experience.

</details>

<details>
<summary><strong>Deployment</strong></summary>

<br>

The portfolio is hosted on Cloudflare.

Cloudflare Pages configuration:

| Setting | Value |
| :--- | :--- |
| Framework preset | None |
| Production branch | `main` |
| Build command | None |
| Output directory | `public` |

Alternatively, deploy using Cloudflare Workers:

```bash
npx wrangler deploy
```

</details>

<details>
<summary><strong>Dependencies and credits</strong></summary>

<br>

Three.js r128 is locally hosted and version-pinned, with Subresource Integrity verification. The original MIT licence is included in the repository.

The current version is retained for compatibility with the existing rendering implementation and geometry.

The mechanical keyboard is inspired by the KICK75. The magnetic switch visualisation combines CAD-derived exterior geometry with reconstructed internal components.

This project is independent and is not affiliated with the keyboard or switch manufacturers.

</details>

---

<div align="center">

Designed and developed by **Tazio Petersen**.

[Portfolio](https://tazio.is-a.dev/) · [GitHub](https://github.com/Tazio0) · [LinkedIn](https://www.linkedin.com/in/taziopetersen/)

</div>
