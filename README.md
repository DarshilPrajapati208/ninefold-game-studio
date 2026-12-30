# NINEFOLD — Independent Game Studio Website

A restrained, dark-led studio website for **Ninefold**, a fictional eleven-person independent game studio based in Bristol, United Kingdom. Built with React, TypeScript, Tailwind CSS v4, and Framer Motion (`motion/react`), the site pairs heavy grotesk display typography, bone-on-obsidian contrast, and a single signal-green accent with a stepped 16×16 CSS pixel character walking along a hairline beneath the hero.

**Repository:** [github.com/DarshilPrajapati208/ninefold-game-studio](https://github.com/DarshilPrajapati208/ninefold-game-studio)  
**Live Website:** [ninefold-game-studio.darshillprajapati97.workers.dev](https://ninefold-game-studio.darshillprajapati97.workers.dev/)

---

## Project Preview

```markdown
<!-- Replace this placeholder with a screenshot of your deployed site (e.g., docs/preview.png) -->
![NINEFOLD Studio Website Preview](path/to/preview-screenshot.png)
```

> **Preview Note:** Replace `path/to/preview-screenshot.png` with a captured desktop screenshot once hosted or committed to the repository.

---

## Project Overview & Goals

Ninefold is designed as an **editorial studio presence, not a storefront**. Rather than crowded store cards, video players, telemetry tickers, or marketing hyperbole, the site communicates a small studio's discipline through typography, cadence, and tactile restraint:

- **Studio-first framing:** Present Ninefold's released catalogue (`ROPE`, `TIDEHOLD`, `LAST BUS TO VELKA`), current unannounced fourth project (`TARGET: 2028. PC FIRST.`), team credits, working principles, press record, and Bristol studio openings.
- **Interactive restraint:** Provide purposeful interactions without visual bloat—an index-swapping games showcase, a cursor-tracking team portrait preview on desktop, a pure CSS `steps()` pixel walker, and working modal dialogs for the press sheet, open role applications, and studio questions.
- **Deterministic copy and logic:** Pure studio logic, sprite grids, form validation, and copy invariants (including strict verification that zero dashes appear anywhere in visible studio copy) are decoupled into standalone TypeScript modules covered by `node:test` unit tests.

---

## Design Philosophy & Original Website Brief

The implementation follows the original **Ninefold** architectural brief:

- **Tone & Restraint:** Confident, sparse, and grounded. No glassmorphism, no CSS gradients, no neon or glow effects, no drop-shadowed cards, no icon grids, no emojis, no autoplaying trailers, no vanity player-count statistics, no `100vh` hero lockouts, and **no dashes (`-`, `–`, `—`) anywhere in visible copy**.
- **Section Color Rhythm:** Dark-led visual pacing (`dark → dark → surface → light → dark → accent → dark footer`). One deliberate light bone section (`002/ Eleven people`) anchors the team credits, and one signal-green inset panel (`Work with us`) anchors recruitment.
- **Signature Motif:** A single 16×16 pixel character drawn in bone and signal green walks left to right along the 1px hairline under the hero using CSS `steps()` animations—never `<canvas>`, sprite sheets, or audio—and rests quietly at the right end of the footer hairline.

---

## Design System

### Color Tokens (`src/index.css`)

| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--ink` | `#131417` | Default dark ground and text on light/accent surfaces |
| `--paper` | `#ECE8E1` | Bone text on dark and ground for the studio credits panel |
| `--accent` | `#79C043` | Signal green for primary actions, line emphasis, and jobs panel |
| `--on-accent` | `#131417` | Dark foreground text on signal green |
| `--surface` | `#1C1E22` | Elevated surface ground (`001/ In development` & modal panels) |
| `--muted` | `#8D9099` | Secondary prose, muted labels, and inactive states |
| `--line` | `rgba(236, 232, 225, 0.15)` | 1px hairlines on dark grounds |
| `--line-dark` | `rgba(19, 20, 23, 0.16)` | 1px hairlines inside the light bone studio credits panel |
| `--radius` | `8px` | Media containers, mobile inputs, and floating portrait frames |
| `--panel-radius` | `24px` | Inset studio credits panel and signal-green jobs panel |

### Typography (`index.html` & `src/index.css`)

Loaded from Google Fonts (`Archivo`, `Inter`, `IBM Plex Mono`):

```html
<link
  href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;900&family=Inter:wght@300;400&family=IBM+Plex+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

| Layer | Typeface | Weights | Usage & Scale |
| :--- | :--- | :--- | :--- |
| **Display** | `Archivo` | `500`, `700`, `900` | Uppercase wordmarks and titles (`clamp(52px, 8vw, 132px)` scale, `line-height: 0.9`, `letter-spacing: -0.04em`; full-width hero/footer wordmarks scaled to container width), plus `500` weight `26px` featured quote |
| **Body** | `Inter` | `300`, `400` | Clean light prose (`16px`, `line-height: 1.6`; `20px–24px` in development statement) |
| **Meta Layer** | `IBM Plex Mono` | `400`, `500` | `11px` uppercase with `0.06em` letter spacing and `tabular-nums` for section indices (`000/`–`004/`), platforms, release years, roles, and navigation links |

No italics are used anywhere; emphasis is carried by signal green (`--accent`) and weight/scale contrast.

---

## All 11 Website Sections

1. **Navbar (`src/components/Navbar.tsx`)**
   Fixed `70px` top bar that stays transparent over the hero and transitions to solid `#131417` with a `1px` bottom hairline once `window.scrollY > 80`. Displays `NINEFOLD` on the left, four uppercase mono section links (`Games`, `Studio`, `Press`, `Jobs`) and the green `Press kit` pill with a dark circular arrow badge on the right. Collapses cleanly into a mobile menu toggle below `768px`.

2. **Hero (`src/components/Hero.tsx`)**
   Constrained to `min-h-[clamp(560px,80vh,860px)]` (avoiding `100vh` lockouts). Features full-bleed painterly rope-bridge key art settling from `scale(1.04)` over `1.3s`, a flat contrast wash, the top-left statement (*"We make small games about difficult places."* + `ELEVEN PEOPLE. BRISTOL. ONE GAME AT A TIME.`), and the bottom-edge `NINEFOLD` wordmark rising `24px` over `1s`.

3. **The Pixel Line (`src/components/PixelWalkerLine.tsx`)**
   Sits directly beneath the hero on a `1px` hairline (`rgba(236, 232, 225, 0.15)`), hosting the continuously stepping 16×16 pixel character.

4. **Games — Index Swap (`src/components/GamesSection.tsx`)**
   Labelled `000/ Games` on `--ink`. Lists three large titles on the left (`ROPE`, `TIDEHOLD`, `LAST BUS TO VELKA`) with descriptions and external store `<a href>` links (`Steam`, `Nintendo eShop`, `PlayStation Store`, `Xbox Store`, `itch.io`). Hovering, focusing, or keyboard-navigating (`ArrowUp`/`ArrowDown`/`Home`/`End`) swaps the right-hand `4:3` key art (`0.2s` opacity crossfade) and mono platform/release metadata.

5. **Currently Making — Statement (`src/components/InDevelopmentSection.tsx`)**
   Set on `--surface` (`#1C1E22`) between hairlines. Places `001/ In development` in the left one-third column (`4/12`) and a `24px` statement about Ninefold's unannounced fourth game alongside `TARGET: 2028. PC FIRST.` in the right two-thirds (`8/12`).

6. **The Studio — Credits List (`src/components/StudioCreditsSection.tsx`)**
   The single light section on `--paper` (`#ECE8E1`), inset `16px` with `24px` panel radius (`--panel-radius`). Lists all eleven studio members and their mono roles across hairline rows. On desktop (`>= 768px`), hovering a row reveals a `152×202px` editorial portrait that tracks the cursor via a spring physics interpolation (`useSpring`) clamped safely inside the viewport.

7. **How We Work — Numbered Rows (`src/components/PrinciplesSection.tsx`)**
   Labelled `003/ Principles` on `--ink`. Four hairline-separated rows (`01`–`04`) detailing team ceiling, single-game focus, tracked 35-hour weeks without crunch, and self-publishing.

8. **Press and Awards — Ruled List (`src/components/PressSection.tsx`)**
   Labelled `004/ Press` on `--ink`. Six ruled rows covering `Eurogamer`, `Edge`, `BAFTA Games`, `IGF`, `Rock Paper Shotgun`, and `Develop:Brighton`, aligned with tabular years (`2023`–`2025`).

9. **One Quote (`src/components/QuoteSection.tsx`)**
   Centered editorial blockquote on `--ink` set in `Archivo 500` at `26px` (`22px` on mobile) with the mono signature `Edge, issue 402`.

10. **Work With Us — Accent Panel (`src/components/WorkWithUsSection.tsx`)**
    Inset `16px` panel with `24px` corner radius on signal green (`#79C043`) with `#131417` text. Announces two open Bristol roles (`Gameplay engineer` and `Environment artist`), pairs two working modal triggers (`See both roles` and `Ask a question first`), and notes `BRISTOL, THREE DAYS IN THE STUDIO. NO FULLY REMOTE, SORRY.`

11. **Footer (`src/components/Footer.tsx`)**
    Returns to `--ink`, presenting studio metadata, Bristol address (`Unit 2, Jamaica Street, Bristol BS2 8JP`), `hello@ninefold.games`, three footer actions (`Games`, `Press kit`, `Jobs`), the pixel character resting at the right end of its hairline, and a giant cropped `NINEFOLD` wordmark anchored along the bottom edge.

> **Interactive Dialogs (`src/components/StudioModals.tsx`):** Supports three accessible modal flows triggered from the Navbar, Work With Us panel, and Footer: **Press Kit** (downloads a generated `ninefold_press_sheet.txt` and copies `hello@ninefold.games`), **Open Roles** (role switcher + validated application form with confirmation state), and **Ask a Question First** (validated studio inquiry form with confirmation state). *Note: Form submissions validate client-side and display a confirmation state in the UI; no backend email or database endpoint is connected.*

---

## Pixel Walker Animation

Defined in `src/utils/pixelSprite.ts`, `src/components/PixelWalkerLine.tsx`, and `src/index.css`:

- **Pure CSS Grid Sprite:** Each frame is a `16×16` string grid parsed into 256 `<div>` cells (`32×32px` container, `2px` per pixel) colored exclusively with `--paper` (`#ECE8E1`), `--accent` (`#79C043`), or `transparent`. There is no `<canvas>`, no external sprite sheet image, and no sound.
- **Stepped Walk Cycle (`steps(1, end)`):** Four walk frames (`WALK_FRAMES[0..3]`) are stacked via CSS and cycled sequentially over `0.72s` (`1.44s` on mobile) using `@keyframes ninefold-frame-0..3` with `steps(1, end)`, producing crisp frame-by-frame sprite ticks instead of linear fades.
- **Stepped Horizontal Travel:** The track uses `container-type: inline-size` (`.walker-track`) so `.walker-travel` animates `transform: translateX(0)` to `transform: translateX(calc(100cqw - 32px))` over `40s` in `steps(320, end)` on desktop (`80s` in `steps(160, end)` on mobile).
- **Resting & Reduced Motion States:** `PixelWalkerLine` accepts `mode="walking"` (hero hairline) or `mode="resting"` (`REST_FRAME` parked at the right end of the footer hairline). When `prefers-reduced-motion: reduce` is enabled, CSS animations are disabled and the walker rests cleanly at the left end (`translateX(0)`).

---

## Responsive Design Details

- **Desktop (`>= 768px` / baseline `1440px`):** `1280px` max-width container with `40px` (`px-10`) horizontal gutters and `120px` (`py-[120px]`) section rhythm. Single-line hero `NINEFOLD` wordmark spans across the bottom edge; `GamesSection` shows the sticky `4:3` key art preview; `StudioCreditsSection` activates the cursor-following portrait.
- **Tablet:** Keeps the two-column `GamesSection` key art swap at scaled container width while preserving generous touch targets (`>= 40px`–`44px`).
- **Mobile (`< 768px`):**
  - Hero `NINEFOLD` wordmark splits across two lines (`NINE` / `FOLD`) at `52px`.
  - Navbar retains `NINEFOLD`, the `Press kit` pill, and an expandable mobile navigation drawer (`70px` header height).
  - `GamesSection` hides the right-hand hover art panel and displays a `w-28` (`aspect-[4/3]`) thumbnail plus mono platform/release metadata inline within each game row.
  - `StudioCreditsSection` disables the cursor-following portrait.
  - Pixel walker travels at half speed (`80s` across the hairline).
  - `overflow-x: clip` on `<body>` prevents horizontal page scrolling.

---

## Motion & Animation Features

All animations use `cubic-bezier(0.22, 1, 0.36, 1)` easing (`EASE_OUT_EXPO`) and GPU-friendly properties (`transform`, `opacity`):

- **Hero Wordmark Rise:** Translates `y: 24px -> 0` and fades in over `1.0s` on mount.
- **Hero Key Art Settle:** Scales from `1.04 -> 1.0` over `1.3s` on mount.
- **Games Index Swap Crossfade:** Crossfades stacked key art frames over `0.2s` on hover, click, or keyboard focus.
- **Spring Cursor Portrait:** Uses Framer Motion `useMotionValue` + `useSpring({ stiffness: 260, damping: 28, mass: 0.55 })` paired with `clampPortraitPosition()` in `src/utils/studioLogic.ts` so the portrait never clips past viewport edges.

---

## Technology Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript (`tsconfig.json` strict bundler setup, `noEmit: true`)
- **Build Tool:** Vite 8 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`) + custom CSS properties and `@keyframes`
- **Motion:** Framer Motion (`motion/react`)
- **Icons:** `lucide-react` (`ArrowUpRight`, `Menu`, `X`, `Download`, `Copy`, `Check`)
- **Testing:** Node.js built-in test runner (`node:test`, `node:assert/strict`) executed via `tsx --test`

---

## Dependencies & Package Versions

Exact versions from `package.json`:

### Runtime Dependencies
| Package | Version | Role in Project |
| :--- | :--- | :--- |
| `react` | `^19.0.1` | UI component library |
| `react-dom` | `^19.0.1` | DOM rendering |
| `motion` | `^12.23.24` | Framer Motion (`motion/react`) animations & springs |
| `lucide-react` | `^0.546.0` | Minimal arrow, menu, close, and modal action icons |
| `clsx` | `^2.1.1` | Conditional class utility (installed per brief) |
| `vite` | `^8.3.0` | Development server & production bundler |
| `@vitejs/plugin-react` | `^6.1.1` | React Fast Refresh / JSX transform for Vite |
| `@tailwindcss/vite` | `^4.3.3` | Tailwind CSS v4 Vite integration |
| `@google/genai` | `^2.4.0` | Included from starter template (unused by frontend) |
| `express` | `^4.21.2` | Included from starter template (unused; static SPA) |
| `dotenv` | `^17.2.3` | Included from starter template (unused by frontend) |

### Development Dependencies
| Package | Version | Role |
| :--- | :--- | :--- |
| `typescript` | `^7.0.2` | TypeScript compiler (`tsc --noEmit`) |
| `tailwindcss` | `^4.3.3` | Tailwind CSS v4 engine |
| `tsx` | `^4.21.0` | TypeScript execution for `node:test` unit test suites |
| `autoprefixer` | `^10.4.21` | CSS vendor prefixing |
| `esbuild` | `^0.25.0` | Bundler toolchain dependency |
| `@types/node` | `^22.14.0` | Node.js type definitions |
| `@types/react` | `^19.3.0` | React type definitions |
| `@types/react-dom` | `^19.3.0` | React DOM type definitions |
| `@types/express` | `^4.17.21` | Express type definitions (starter template) |

---

## Project Folder Structure

```text
ninefold-game-studio/
├── .env.example
├── .gitignore
├── bun.lock
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    │   └── images/
    │       ├── game_rope_1794811367376.jpg
    │       ├── game_tidehold_1794811369430.jpg
    │       ├── game_velka_1794811368040.jpg
    │       ├── hero_rope_bridge_1794811365945.jpg
    │       ├── portrait_amara_obi_1794811373008.jpg
    │       ├── portrait_daniel_oke_1794811375124.jpg
    │       ├── portrait_elsa_berg_1794811373710.jpg
    │       ├── portrait_jonah_price_1794811370094.jpg
    │       ├── portrait_kit_nakamura_1794811379141.jpg
    │       ├── portrait_maud_ferris_1794811369728.jpg
    │       ├── portrait_nora_hall_1794811486342.jpg
    │       ├── portrait_pavel_ruzicka_1794811490740.jpg
    │       ├── portrait_ruairi_doyle_1794811372379.jpg
    │       ├── portrait_sofia_klein_1794811370668.jpg
    │       └── portrait_toby_anand_1794811370337.jpg
    ├── components/
    │   ├── Footer.tsx
    │   ├── GamesSection.tsx
    │   ├── Hero.tsx
    │   ├── InDevelopmentSection.tsx
    │   ├── Navbar.tsx
    │   ├── PixelWalkerLine.tsx
    │   ├── PressSection.tsx
    │   ├── PrinciplesSection.tsx
    │   ├── QuoteSection.tsx
    │   ├── StudioCreditsSection.tsx
    │   ├── StudioModals.tsx
    │   └── WorkWithUsSection.tsx
    ├── data/
    │   ├── studio.test.ts
    │   └── studio.ts
    └── utils/
        ├── pixelSprite.test.ts
        ├── pixelSprite.ts
        ├── studioLogic.test.ts
        └── studioLogic.ts
```

---

## Installation Instructions

### Prerequisites
- **Node.js** `20+` (or **Bun**, as a `bun.lock` lockfile is also present)
- **npm** `10+`

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/DarshilPrajapati208/ninefold-game-studio.git
cd ninefold-game-studio

# 2. Install dependencies
npm install
```

*(No environment variables are required to run the static Ninefold studio frontend locally.)*

---

## Development Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on `http://localhost:3000` (`--port=3000 --host=0.0.0.0`) |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npx tsx --test src/utils/pixelSprite.test.ts src/utils/studioLogic.test.ts src/data/studio.test.ts` | Runs all 10 unit tests covering sprite geometry, scroll/cursor logic, form validation, and zero-dash copy invariants |

---

## Production Build Instructions

```bash
# Build production bundle into dist/
npm run build

# Preview the production bundle locally
npm run preview

# Remove build artifacts (dist/ and server.js)
npm run clean
```

`vite.config.ts` registers a custom `copy-unbundled-src-assets` Rollup/Vite plugin (`apply: 'build'`) that copies `src/assets/` into `dist/src/assets/`, ensuring root-relative `/src/assets/images/*.jpg` image paths resolve cleanly in static production builds.

---

## Deployment Instructions for Cloudflare Pages

This project compiles to a pure static bundle in `dist/`, making it directly compatible with **Cloudflare Pages**:

1. Log in to the **Cloudflare Dashboard** and navigate to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select the repository **`DarshilPrajapati208/ninefold-game-studio`**.
3. Configure the build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Under **Environment variables** (or `.node-version`), set `NODE_VERSION` to `20` or `22` if needed so Vite 8 and TypeScript run on a modern Node LTS runtime.
5. Click **Save and Deploy**.

> **Asset Check:** Because `vite.config.ts` copies `src/assets/` into `dist/src/assets/` during `npm run build`, all hero, game key art, and team portrait assets are served statically from `/src/assets/images/...` with no extra configuration.

---

## GitHub Integration & Automatic Deployment

Once connected to Cloudflare Pages via GitHub OAuth:

- **Production deployments:** Every push to `main` automatically runs `npm run build` and publishes the updated `dist/` bundle to your production Cloudflare Pages domain.
- **Preview deployments:** Every pull request or push to a feature branch automatically generates an isolated Cloudflare Pages preview URL for design and responsive review before merging.
- **Recommended pre-merge checks:** Run `npm run lint`, `npm run build`, and the `npx tsx --test` unit test suite locally or in GitHub Actions before merging to `main`.

---

## Accessibility & Reduced-Motion Support

- **Semantic Landmarks & Headings:** Uses `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<figure>`/`<blockquote>`/`<figcaption>`, and `<footer>`, maintaining a single `<h1>` (`NINEFOLD`).
- **Keyboard & Focus Discipline:** Visible `focus-visible` rings across all links, buttons, and modal controls; `GamesSection` supports `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `Home`, and `End` keys with `aria-pressed` states; `StudioModals` implements `role="dialog"`, `aria-modal="true"`, backdrop click dismissal, and `Escape` key closing.
- **Reduced Motion (`prefers-reduced-motion: reduce`):**
  - Framer Motion `useReducedMotion()` disables the hero scale settle, hero wordmark rise, crossfade delay, and spring cursor smoothing.
  - `@media (prefers-reduced-motion: reduce)` in `src/index.css` halts both the pixel walker's horizontal travel and walk-frame cycling, parking the character cleanly at the left end of the hairline (`translateX(0)`).

---

## Browser Compatibility

Targets modern evergreen browsers supporting ES2022, CSS Grid, CSS Custom Properties, and CSS Container Queries (`container-type: inline-size` / `100cqw`):

- Chrome / Edge `105+`
- Firefox `110+`
- Safari `16+` (macOS & iOS)

---

## Future Development Roadmap

- [ ] Connect `StudioModals` application and question forms to a serverless backend endpoint (e.g., Cloudflare Pages Functions + email relay) for real message delivery.
- [ ] Replace placeholder store root links (`store.steampowered.com`, `nintendo.com`, `store.playstation.com`, `xbox.com`, `itch.io`) with specific title pages once live.
- [ ] Package downloadable high-resolution key art, logos, and studio photography into a real `.zip` archive in the Press Kit modal.
- [ ] Add automated GitHub Actions CI workflow running `npm run lint`, `npx tsx --test`, and `npm run build` on every pull request.
- [ ] Capture and commit final desktop and mobile preview screenshots for this `README.md`.

---

## Contribution Guidelines

1. Fork the repository and create a feature branch from `main` (e.g., `git checkout -b feat/update-press-list`).
2. Keep changes modular across `src/components/`, `src/data/`, and `src/utils/`.
3. Respect the studio copy rules—ensure no hyphens, en dashes, or em dashes are introduced into `src/data/studio.ts` copy (enforced by `src/data/studio.test.ts`).
4. Verify your changes before opening a Pull Request:
   ```bash
   npm run lint
   npx tsx --test src/utils/pixelSprite.test.ts src/utils/studioLogic.test.ts src/data/studio.test.ts
   npm run build
   ```
5. Open a Pull Request describing what changed and why.

---

## License

No `LICENSE` file is currently present in this repository. Until an explicit license is added by the repository owner, all rights remain reserved and redistribution terms are unspecified.

---

## Author

**Darshil K Prajapati**  
GitHub: [https://github.com/DarshilPrajapati208](https://github.com/DarshilPrajapati208)
