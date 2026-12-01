<div align="center">

🌐 **English** &nbsp;·&nbsp; [**العربية**](README.ar.md)

<br />

<img src="public/og.png" alt="ReyadBlocks (Blocks Code): animated UI blocks with an AI prompt and the real code for each one" width="100%" />

# ReyadBlocks (Blocks Code) | Animated React UI Components, Tailwind CSS Blocks & AI Prompts

**ReyadBlocks (Blocks Code)**, created by **Mohamed Reyad (@reyad-dev)**, is an open-source library of **38 motion-first UI blocks** (26 full-width page sections and 12 reusable components) built with **React 19 and Tailwind CSS v4**, with animations in Framer Motion or GSAP.

Customize any block live in your browser, then either copy a **detailed AI prompt** for your coding agent (Claude Code, Cursor, v0, Bolt, Lovable…) or copy the **production-ready code** and ship.

[**Live Demo**](https://blocks.reyad.site/) · [**Page Builder**](https://blocks.reyad.site/builder/) · [**اقرأ الشرح بالعربي**](README.ar.md) · [**Add a Block**](#add-your-own-block)

![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?logo=framer&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## Table of Contents

- [Why ReyadBlocks?](#why-reyadblocks)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [All 38 Blocks](#all-38-blocks)
- [Quick Start](#quick-start)
- [Use a Block in Your Project](#use-a-block-in-your-project)
- [How It Works Under the Hood](#how-it-works-under-the-hood)
- [Add Your Own Block](#add-your-own-block)
- [Deploy Anywhere](#deploy-anywhere)
- [Tech Stack & Roadmap](#tech-stack--roadmap)
- [Author & License](#author--license)

---

## Why ReyadBlocks?

Vibe coding works best when your AI coding agent gets a **precise engineering brief**, not a vague *"make a cool hero section"*. Most component libraries only give you static code snippets. **Blocks Code** generates **both the AI prompt and the real working code from a single source of truth**:

| Output | What you get | Best used when |
|---|---|---|
| **AI Prompt** | A complete specification: layout hierarchy, exact copy, color/radius tokens, motion choreography with exact durations, springs, and easings, plus accessibility rules. Rewrites itself for **8 target stacks** (React, Next.js, Vue 3, Svelte 5, Astro, plain HTML/CSS/JS, Flutter, or SwiftUI). | You want your AI agent to build the block cleanly inside *your* codebase, conventions, or framework. |
| **Real Code** | A self-contained **React + Tailwind CSS v4** component with the same source that runs in the live preview. Select blocks also include plain **HTML/CSS/JS** variants. | You want to drop the component into your project and ship in 30 seconds. |

Every tweak you make — changing a headline, picking a brand color, or shifting the motion intensity — updates **the live preview, the AI prompt, and the exported code together in real time**.

---

## Key Features

- **Interactive Live Playground:** Edit copy, colors, numeric sliders, dropdown presets, and feature toggles per block. Preview at **Desktop (`100%`)**, **Tablet (`768px`)**, and **Mobile (`390px`)** widths powered by CSS container queries, plus **Replay**, **Remix** (harmonious random color palette & motion), **Reset**, **Share** (URL hash `#o=...` preserves your customizations), and **Add to page**.
- **Studio settings:** Open Studio in the header on any page. Settings persist across tabs (`localStorage` + `useSyncExternalStore`):
  - **Brand Tokens:** Choose from 4 built-in dark palettes (*Midnight*, *Ember*, *Mint*, *Grape*) or define custom Primary, Secondary, Tertiary, Background, Surface, Text colors and Corner Radius. Every block, prompt, and code export adopts your tokens automatically.
  - **Motion Feel:** Switch globally between **Calm** (slower, subtler), **Lively** (as designed), and **Wild** (faster, punchier) to scale animation durations and intensities across the entire library.
  - **Arabic & RTL Mode (`EN` / `عربي`):** Instantly preview blocks in Arabic with right-to-left (`dir="rtl"`) layout and `IBM Plex Sans Arabic`. Generated prompts automatically append RTL and logical-property instructions, and exported code includes RTL wrapper notes.
- **Visual Page Builder ([`/builder/`](https://blocks.reyad.site/builder/)):** Collect sections and components as you browse, reorder them via drag-and-drop or `↑` / `↓` buttons, inspect the stacked live page preview, and export either:
  - **One unified multi-section AI prompt** describing the whole page in order, or
  - **A ready-to-run ZIP archive** (generated client-side with zero external dependencies) containing `Page.tsx`, `components/blocks/*.tsx`, `PROMPT.md`, and `README.md`.
- **8 Target Stacks for Prompts:** Switch the prompt output between React, Next.js (App Router), Vue 3 (`motion-v`), Svelte 5 (`svelte/motion`), Astro (React island), Plain HTML/CSS/JS, Flutter (Dart), and SwiftUI.
- **shadcn Registry Compatible:** Every block exposes a static registry item at `/r/<slug>.json` (and full index at `/r/registry.json`), so you can install any block with one CLI command.
- **Fast Search, Tag Filters & Category Navigation:** Filter instantly from the home hero (press `/` to focus search), click tag pills, or jump via the scrollable header category strip across all 16 categories (`/browse/<view>/`).
- **Sealed & Lazy-Loaded Previews:** Every block renders inside an isolated frame (`isolate`, `contain: layout paint`, `#` anchor click guard) so fixed elements, z-index layers, or demo links never interfere with the host page. Gallery previews lazy-mount only near the viewport for smooth scrolling.
- **Accessible & SEO-Ready:** Built with `prefers-reduced-motion` support, keyboard navigation, semantic landmarks, `@astrojs/sitemap`, canonical URLs, Open Graph / Twitter cards, JSON-LD (`WebSite`, `ItemList`, `SoftwareSourceCode`), and `robots.txt`.

---

## Screenshots

| Library | Playground | Page Builder (Arabic, RTL) |
|---|---|---|
| ![Blocks Code library with kinetic headline and search](docs/screenshots/library.jpg) | ![Block playground with live controls, prompt and code](docs/screenshots/playground.jpg) | ![Page builder exporting an Arabic right-to-left page](docs/screenshots/page-builder-arabic.jpg) |

---

## All 38 Blocks

The library includes **38 self-contained blocks**, with **26 full-width sections** and **12 reusable components**.

### Sections (25)

| Block | Category | Signature motion & interaction | Code |
|---|---|---|---|
| [Kinetic Aurora](https://blocks.reyad.site/blocks/hero/kinetic-aurora/) | Hero | Blur-to-sharp word reveal, drifting aurora, magnetic CTA, cursor spotlight | React, HTML |
| [Particle Bloom](https://blocks.reyad.site/blocks/hero/particle-bloom/) | Hero | Canvas particles assemble the headline, part around the cursor, burst on click | React |
| [X-Ray Lens](https://blocks.reyad.site/blocks/hero/xray-lens/) | Hero | Cursor lens cuts through to reveal the pixel-aligned blueprint beneath | React |
| [Orbit Carousel](https://blocks.reyad.site/blocks/hero/orbit-carousel/) | Hero | Tilted 3D ring of cards with drag inertia, hover slowdown, and depth shading | React |
| [Launch Countdown](https://blocks.reyad.site/blocks/hero/launch-countdown/) | Hero | 3D split-flap countdown digits, rotating light rays, morphing waitlist form | React |
| [Showcase Columns](https://blocks.reyad.site/blocks/hero/showcase-columns/) | Hero | Counter-scrolling work columns that ease under the cursor, drawn underline | React |
| [Reelmark Video Hero](https://blocks.reyad.site/blocks/hero/reelmark/) | Hero | Arched 10-card curved video carousel with drag momentum & `ReelmarkNav` | React |
| [Cycling Logo Wall](https://blocks.reyad.site/blocks/logos/cycling-wall/) | Logos | Blur-rise logo swaps (random or diagonal wave) with grid-line spotlight | React |
| [Bento Spotlight](https://blocks.reyad.site/blocks/features/bento-spotlight/) | Features | Cursor-tracked border glow, 3D tilt, four animated mini-illustrations | React |
| [Dish Orbit Carousel](https://blocks.reyad.site/blocks/features/feature-orbit/) | Features | Restaurant menu with transparent plate photos, orbital transitions, and an interactive dish picker | React |
| [Live Bento](https://blocks.reyad.site/blocks/features/live-bento/) | Features | Six working micro-demos (chart scrub, gauge, flow switches, globe, scan, orbit) | React |
| [Hotspot Explorer](https://blocks.reyad.site/blocks/features/hotspot-explorer/) | Features | Interactive product tour with pulsing hotspots, spotlight glide, and auto-tour | React |
| [Process Steps](https://blocks.reyad.site/blocks/features/process-steps/) | Features | Morphing 72-point SVG shape per step, rolling step numbers, timer tabs | React |
| [Compare Slider](https://blocks.reyad.site/blocks/features/compare-slider/) | Features | Spring-smoothed before/after slider with teaching sweep, touch & arrow keys | React |
| [Product Customizer](https://blocks.reyad.site/blocks/features/product-customizer/) | Features | Liquid color pour, material finishes, size spring, live engraving | React |
| [Gallery Lightbox](https://blocks.reyad.site/blocks/features/gallery-lightbox/) | Features | Filter reflow with layout animation and shared-element lightbox with swipe | React |
| [Scroll Expand Media](https://blocks.reyad.site/blocks/features/scroll-expand/) | Features | Scroll-driven clip-path expansion from inset card to full-bleed media stage | React |
| [Scroll Counters](https://blocks.reyad.site/blocks/stats/scroll-counters/) | Stats | Staggered wave count-up or scroll-scrubbed metrics, bars, and pop-in badges | React |
| [Rolling Pricing](https://blocks.reyad.site/blocks/pricing/rolling-pricing/) | Pricing | Sliding billing switch, digit-by-digit rolling prices, rotating conic border | React |
| [Compare Table Pricing](https://blocks.reyad.site/blocks/pricing/compare-table/) | Pricing | Gliding highlighted plan column, rolling prices, drawn checkmarks, diff filter | React |
| [Swipe Deck](https://blocks.reyad.site/blocks/testimonials/swipe-deck/) | Testimonials | Physical draggable card stack with fling velocity and autoplay | React |
| [Marquee Testimonial Wall](https://blocks.reyad.site/blocks/testimonials/marquee-wall/) | Testimonials | Counter-scrolling review columns, hover stop, marker-sweep phrase highlights | React |
| [Spring FAQ](https://blocks.reyad.site/blocks/faq/spring-accordion/) | FAQ | Spring accordion with live search filtering, match highlighting, card lift | React |
| [Velocity Marquee](https://blocks.reyad.site/blocks/cta/velocity-marquee/) | CTA | Giant text rows that speed up, reverse, and skew with scroll velocity | React |
| [Quote Builder](https://blocks.reyad.site/blocks/cta/quote-builder/) | CTA | Interactive estimate calculator with service picker, slider, and odometer total | React |
| [Giant Wordmark Footer](https://blocks.reyad.site/blocks/footer/giant-wordmark/) | Footer | Complete footer crowned by an edge-to-edge wordmark with letter lift & spotlight | React |

### Components (12)

| Block | Category | Signature motion & interaction | Code |
|---|---|---|---|
| [Liquid Magnet Button](https://blocks.reyad.site/blocks/buttons/liquid-magnet/) | Buttons | Magnetic cursor pull, directional liquid entry/exit fill, click ripple | React, HTML |
| [Hold to Confirm](https://blocks.reyad.site/blocks/buttons/hold-confirm/) | Buttons | Press-and-hold fill, SVG progress ring, tension shake, confetti burst | React |
| [Signature Button Set](https://blocks.reyad.site/blocks/buttons/signature-set/) | Buttons | 6 reusable buttons: border beam, shimmer, 3D push, glow track, arrow fill, text roll | React |
| [Bottom Border Stroke Pulse](https://blocks.reyad.site/blocks/buttons/border-pulse/) | Buttons | Bottom border laser stroke sweep with ambient downward glow reflection | React |
| [Decode Scramble](https://blocks.reyad.site/blocks/text/decode-scramble/) | Text | Per-character glyph scramble decode on scroll into view and hover replay | React, HTML |
| [Flip Word Rotator](https://blocks.reyad.site/blocks/text/flip-rotator/) | Text | Staggered 3D letter flip, spring container width morph, countdown underline | React |
| [Holo Foil Card](https://blocks.reyad.site/blocks/cards/holo-foil/) | Cards | 3D cursor tilt, angle-driven rainbow foil & sparkles, glare, spring card flip | React |
| [Morph Cursor](https://blocks.reyad.site/blocks/cursor/morph-cursor/) | Cursor | Spring ring + comet trail that snaps to buttons, labels media, and becomes a text caret | React |
| [Floating Fields](https://blocks.reyad.site/blocks/inputs/floating-field/) | Inputs | Reusable text, email, and password inputs with floating labels, validation & toggle | React |
| [Searchable Select](https://blocks.reyad.site/blocks/inputs/search-select/) | Inputs | Controlled searchable dropdown with keyboard listbox navigation & native form support | React |
| [Checkbox & Switch](https://blocks.reyad.site/blocks/forms/choice-controls/) | Forms | Accessible native checkbox and animated switch controls with keyboard & disabled states | React |
| [Morph Navbar](https://blocks.reyad.site/blocks/navigation/morph-navbar/) | Navigation | Floating pill navbar that shrinks/hides on scroll, gliding hover pill & mobile panel | React |

---

## Quick Start

Requires **Node.js `>= 22.18`**.

```bash
git clone https://github.com/reyad-dev/blocks-code.git
cd blocks-code
npm install
npm run dev        # Starts dev server at http://localhost:4321
```

### Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local Astro dev server (`http://localhost:4321`) |
| `npm run validate` | Validates all blocks: required files, `defaults` sync between `block.json` & `block.tsx`, self-contained imports, and template syntax |
| `npm run build` | Runs `npm run validate`, then `astro check` (TypeScript/Astro type-checking), then builds static output into `dist/` |
| `npm run build:fast` | Runs `astro build` directly without validation or type-checking |
| `npm run preview` | Serves the built `dist/` folder locally to test production output |
| `npm run new:block -- <category>/<slug> <section\|component>` | Scaffolds a new block folder with `block.json`, `block.tsx`, and `prompt.md` |

> **Windows tip:** Do not run `npm run build` while `npm run dev` is running (they share `node_modules/.vite`). Stop the dev server first if needed.

---

## Use a Block in Your Project

### Option 1: shadcn CLI

Install any block straight into your project using its registry endpoint:

```bash
npx shadcn@latest add https://blocks.reyad.site/r/kinetic-aurora.json
```

The full registry index is also available at `https://blocks.reyad.site/r/registry.json`.

### Option 2: Copy-Paste Real Code

1. Open any block page and customize its colors, copy, and motion sliders.
2. Switch to the **Code** tab, choose a variant where available, and copy the code.
3. Install required dependencies (typically `npm i framer-motion lucide-react`) in a project using **React 19** (or 18+) and **Tailwind CSS v4** (container queries are built in).

### Option 3: Hand the AI Prompt to Your Agent

1. Open the **AI prompt** tab on any block.
2. Pick your target stack (`React`, `Next.js`, `Vue 3`, `Svelte 5`, `Astro`, `HTML`, `Flutter`, or `SwiftUI`).
3. Copy the generated `*.prompt.md` and paste it into **Claude Code, Cursor, v0, Bolt, Lovable**, or any AI coding assistant.

### Option 4: Build a Whole Page

Click **Add to page** on multiple blocks, open the [**Page Builder**](https://blocks.reyad.site/builder/), arrange your sections in order, and download the complete **ZIP project** or copy the **combined page prompt**.

---

## How It Works Under the Hood

### 1. Value Resolution Chain

Every block is driven by a deterministic resolution pipeline (`src/lib/resolve.ts`) so the **preview**, **AI prompt**, and **exported code** never drift out of sync:

```text
block.json defaults
  └─▶ language overrides (i18n.ar when Arabic is active)
        └─▶ brand tokens (Studio: primary, secondary, tertiary, background, surface, text, radius)
              └─▶ motion feel multiplier (Calm: 1.6x duration / 0.5x intensity · Lively: 1x · Wild: 0.6x / 1.7x)
                    └─▶ viewer overrides (Playground controls / URL #o= hash)
                          │
                          ├──► block.tsx  ──► Live Preview + React Code (values injected between @options markers)
                          ├──► prompt.md  ──► Stack-aware AI Prompt (+ automatic RTL section in Arabic mode)
                          └──► code/*     ──► Extra language templates (HTML, Vue, Svelte, Flutter…)
```

### 2. Folder-Per-Block Contract

Every block lives in its own folder under `src/blocks/<category>/<slug>/`:

```text
src/blocks/<category>/<slug>/
├── block.json   # Name, description, kind, tags, dependencies, typed options (+token, motionRole), i18n.ar
├── block.tsx    # Self-contained React component (uses @options-start / @options-end markers)
├── prompt.md    # AI engineering brief using template tags: {{=key}}, {{#if}}…{{/if}}, {{#unless}}, {{#eq}}
└── code/        # Optional extra variants (e.g. html.html, vue.vue, svelte.svelte)
```

- **Self-contained components:** `block.tsx` may only import `react` and packages listed in `block.json` → `dependencies`.
- **Container queries over viewport breakpoints:** Blocks use `@container` / `@md:` / `@lg:` so switching between Desktop, Tablet, and Mobile inside the playground resizes blocks accurately without needing iframes.
- **Zero-dependency state & utilities:** Global Studio state (`src/lib/studio.ts`) uses React's `useSyncExternalStore` + `localStorage` across Astro islands; the template engine (`src/lib/template.ts`) and ZIP archive builder (`src/lib/zip.ts`) are custom and dependency-free.

### 3. Project Structure

```text
blocks-code/
├── .claude/skills/add-block/   # AI-agent skill for adding new blocks or variants
├── .github/workflows/          # Azure Static Web Apps CI/CD & cPanel FTP deploy workflows
├── docs/screenshots/           # Preview screenshots used in documentation
├── public/                     # favicon.svg, og.png, .htaccess, staticwebapp.config.json
├── scripts/
│   ├── new-block.mjs           # CLI scaffolder for new blocks
│   └── validate-blocks.mjs     # Contract validator (defaults sync, imports, templates)
├── src/
│   ├── blocks/                 # 38 blocks grouped by 16 categories
│   ├── components/             # StudioSettings, Playground, PageBuilder, OutputPanel, Stage, Controls, CodeView…
│   ├── layouts/Base.astro      # Shared layout, SEO meta/JSON-LD, header & category strip
│   ├── lib/                    # registry.ts, studio.ts, resolve.ts, template.ts, react-export.ts, shadcn.ts, zip.ts…
│   └── pages/                  # index.astro, browse/[view].astro, blocks/[category]/[slug].astro, builder.astro, r/*.json.ts
├── astro.config.mjs            # Static Astro config with SITE_URL / BASE_PATH support & sitemap
├── wrangler.jsonc              # Cloudflare Workers static assets config
├── PROJECT.md                  # Single source of truth for project state, inventory & decisions
└── CONTRIBUTING.md             # Contribution guidelines & block quality bar
```

---

## Add Your Own Block

1. Scaffold a new block folder:
   ```bash
   npm run new:block -- features/orbit-grid section
   ```
2. Build `block.tsx` with a signature motion idea, container queries (`@container`), and `prefers-reduced-motion` support. Keep the `defaults` object between `// @options-start` and `// @options-end` identical to `block.json`.
3. Write `prompt.md` as a clear engineering brief with exact timing/spring numbers and template variables (`{{=key}}`, `{{#if key}}…{{/if}}`).
4. Optionally bind colors to `"token"` (`primary`, `secondary`, `tertiary`, `background`, `surface`, `text`, `radius`), mark numeric motion controls with `"motionRole"` (`"duration"` or `"intensity"`), add Arabic translations under `i18n.ar`, or drop extra templates into `code/<stem>.<ext>`.
5. Validate and build:
   ```bash
   npm run validate
   npm run build
   ```

See [CONTRIBUTING.md](CONTRIBUTING.md), [PROJECT.md](PROJECT.md), and [.claude/skills/add-block/SKILL.md](.claude/skills/add-block/SKILL.md) for the full spec.

---

## Deploy Anywhere

Because `npm run build` outputs pure static files into `dist/`, you can host **Blocks Code** anywhere:

| Host | Setup |
|---|---|
| **Azure Static Web Apps** | Pre-configured in [`.github/workflows/azure-static-web-apps.yml`](.github/workflows/azure-static-web-apps.yml) with `public/staticwebapp.config.json` (Node 24 build + `skip_app_build: true` upload). |
| **Vercel** | Import the repository (Astro is auto-detected) and set `SITE_URL` to your domain. |
| **Cloudflare Pages / Workers** | Use the Astro preset (`npm run build`, output `dist`), or run `npx wrangler deploy` via [`wrangler.jsonc`](wrangler.jsonc). |
| **cPanel / Apache** | Upload `dist/` to `public_html/` (`.htaccess` is included), or trigger [`.github/workflows/deploy-cpanel.yml`](.github/workflows/deploy-cpanel.yml). |

Optional build environment variables: `SITE_URL` (canonical domain) and `BASE_PATH` (if deploying under a subpath, e.g., `/blocks-code`).

---

## Tech Stack & Roadmap

**Built with:** [Astro 7](https://astro.build) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Framer Motion 14](https://motion.dev) · [Lucide React](https://lucide.dev) · [Shiki 4](https://shiki.style) · [Zod](https://zod.dev) · [TypeScript](https://www.typescriptlang.org)

**Upcoming on the Roadmap:**
- `text` brand token across all dark blocks + light brand presets
- More blocks: contact forms, timelines, team grids, blog cards, 404/empty states
- Visual polish pass on core form primitives (inputs & choice controls)
- Full `i18n.ar` option coverage for array-driven blocks & more HTML/Vue/Svelte variants
- Optional Cloudflare Worker AI remix (*"make it brutalist"*)

See the full roadmap, architectural decisions, and session history in [PROJECT.md](PROJECT.md).

---

## Author & License

Built by **Mohamed Reyad ([@reyad-dev](https://github.com/reyad-dev))** — developer, designer, and vibe coder.

If **ReyadBlocks / Blocks Code** saves you time, a ⭐ star on GitHub helps others discover it!

Licensed under the [MIT License](LICENSE) © Mohamed Reyad.
