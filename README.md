<div align="center">

<img src="public/og.png" alt="ReyadBlocks: animated UI blocks with an AI prompt and the real code for each one" width="100%" />

# ReyadBlocks — Animated React UI Components, Tailwind CSS Blocks & AI Prompts

**ReyadBlocks**, created by **Mohamed Reyad (@reyad-dev)**, is a library of animated UI blocks for React, Tailwind CSS and Framer Motion, with a ready AI prompt and the real code for every component.

Customize any block live, then hand the prompt to your AI coding agent (Claude Code, Cursor, v0, Bolt, Lovable…) or copy the code and ship.

[**Live demo**](https://reyad-dev.github.io/blocks-code/) · [Page builder](https://reyad-dev.github.io/blocks-code/builder/) · [Arabic guide (بالعربي)](README.ar.md) · [Add a block](#add-your-own-block)

![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?logo=framer&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## Why ReyadBlocks?

Vibe coding works best when your AI agent gets a **precise brief**, not "make a cool hero". Most component libraries give you code only. ReyadBlocks gives you **two outputs for every block, generated from the same source**:

| | What you get | Use it when |
|---|---|---|
| **AI prompt** | A detailed spec: layout, exact copy, design tokens, motion choreography with real durations, springs and easings, plus accessibility rules. It targets the stack you choose: React, Next.js, Vue, Svelte, Astro, plain HTML, Flutter or SwiftUI. | You want your agent to build it inside *your* codebase and conventions. |
| **Real code** | A self-contained React + Tailwind CSS v4 + Framer Motion component, identical to the live preview. Some blocks also ship plain HTML/CSS/JS. | You want it working in 30 seconds. |

Change a color, a headline or the motion intensity, and **the preview, the prompt and the code all update together**.

## Features

- **Live playground:** edit colors, copy, layout and motion for every block, and preview at desktop, tablet and mobile widths.
- **AI-ready prompts:** pick the target stack and the prompt rewrites itself.
- **Copy-paste code:** React + Framer Motion, HTML/CSS/JS, with more languages coming.
- **Brand tokens:** set your palette and corner radius once, and every block, prompt and code export uses them.
- **Motion feel:** a global Calm / Lively / Wild switch scales durations and intensities across the whole library.
- **Arabic and RTL mode:** preview every block right-to-left with Arabic copy and an Arabic typeface. Prompts gain RTL instructions automatically.
- **Page builder:** stack blocks, reorder them, then export **one combined prompt** or a **React project ZIP** (`Page.tsx`, one component per section, `PROMPT.md`, `README.md`).
- **shadcn registry:** install any block with `npx shadcn@latest add https://reyad-dev.github.io/blocks-code/r/<block>.json`.
- **Search and tag filters**, plus share links that keep your customizations.
- **Accessible by default:** `prefers-reduced-motion` support, keyboard focus and semantic markup.
- **Deploy anywhere:** a fully static build for GitHub Pages, Vercel, Cloudflare Pages or cPanel.

## Screenshots

| Library | Playground | Page builder (Arabic, RTL) |
|---|---|---|
| ![Blocks Code library with kinetic headline and search](docs/screenshots/library.jpg) | ![Block playground with live controls, prompt and code](docs/screenshots/playground.jpg) | ![Page builder exporting an Arabic right-to-left page](docs/screenshots/page-builder-arabic.jpg) |

## Blocks

| Block | Type | Signature motion | Code |
|---|---|---|---|
| [Kinetic Aurora](https://reyad-dev.github.io/blocks-code/blocks/hero/kinetic-aurora/) | Hero section | Blur-to-sharp word reveal, drifting aurora, magnetic CTA, cursor spotlight | React, HTML |
| [Bento Spotlight](https://reyad-dev.github.io/blocks-code/blocks/features/bento-spotlight/) | Features section | Cursor-tracked border glow, 3D tilt, four animated mini-illustrations | React |
| [Rolling Pricing](https://reyad-dev.github.io/blocks-code/blocks/pricing/rolling-pricing/) | Pricing section | Shared-layout billing switch, rolling digits, rotating conic border | React |
| [Swipe Deck](https://reyad-dev.github.io/blocks-code/blocks/testimonials/swipe-deck/) | Testimonials section | Draggable card stack with velocity and rotation | React |
| [Velocity Marquee](https://reyad-dev.github.io/blocks-code/blocks/cta/velocity-marquee/) | CTA section | Scroll-velocity marquee that reverses and skews | React |
| [Liquid Magnet](https://reyad-dev.github.io/blocks-code/blocks/buttons/liquid-magnet/) | Button | Magnetic pull, directional liquid fill, click ripple | React, HTML |
| [Decode Scramble](https://reyad-dev.github.io/blocks-code/blocks/text/decode-scramble/) | Text effect | Per-character decode with in-view and hover replay | React, HTML |
| [Particle Bloom](https://reyad-dev.github.io/blocks-code/blocks/hero/particle-bloom/) | Hero section | Canvas particles assemble the word, part around the cursor, burst on click | React |
| [X-Ray Lens](https://reyad-dev.github.io/blocks-code/blocks/hero/xray-lens/) | Hero section | Cursor lens reveals the pixel-aligned blueprint under the design | React |
| [Orbit Carousel](https://reyad-dev.github.io/blocks-code/blocks/hero/orbit-carousel/) | Hero section | Tilted 3D card ring with drag inertia and depth shading | React |
| [Hold to Confirm](https://reyad-dev.github.io/blocks-code/blocks/buttons/hold-confirm/) | Button | Press-and-hold fill, progress ring, tension shake, confetti | React |
| [Signature Button Set](https://reyad-dev.github.io/blocks-code/blocks/buttons/signature-set/) | Buttons | Six exports: border beam, shimmer, 3D push, glow track, arrow fill, text roll | React |
| [Holo Foil Card](https://reyad-dev.github.io/blocks-code/blocks/cards/holo-foil/) | Card | 3D tilt, angle-driven rainbow foil, glare, spring flip | React |
| [Flip Word Rotator](https://reyad-dev.github.io/blocks-code/blocks/text/flip-rotator/) | Text effect | Staggered 3D letter flip with spring width morph | React |
| [Morph Navbar](https://reyad-dev.github.io/blocks-code/blocks/navigation/morph-navbar/) | Navigation | Scroll shrink/hide, gliding hover pill, pill-to-panel mobile menu | React |
| [Launch Countdown](https://reyad-dev.github.io/blocks-code/blocks/hero/launch-countdown/) | Hero section | 3D split-flap countdown, light rays, waitlist | React |
| [Showcase Columns](https://reyad-dev.github.io/blocks-code/blocks/hero/showcase-columns/) | Hero section | Counter-scrolling work columns that slow on hover | React |
| [Live Bento](https://reyad-dev.github.io/blocks-code/blocks/features/live-bento/) | Features section | Every tile is a working mini-demo | React |
| [Hotspot Explorer](https://reyad-dev.github.io/blocks-code/blocks/features/hotspot-explorer/) | Features section | Spotlight product tour with hotspots and auto-tour | React |
| [Process Steps](https://reyad-dev.github.io/blocks-code/blocks/features/process-steps/) | Features section | Morphing SVG shape per step, rolling numbers | React |
| [Compare Slider](https://reyad-dev.github.io/blocks-code/blocks/features/compare-slider/) | Features section | Spring before/after with a teaching sweep | React |
| [Product Customizer](https://reyad-dev.github.io/blocks-code/blocks/features/product-customizer/) | Features section | Liquid color pour, finishes, sizes, engraving | React |
| [Gallery Lightbox](https://reyad-dev.github.io/blocks-code/blocks/features/gallery-lightbox/) | Features section | Filter reflow and shared-element lightbox | React |
| [Quote Builder](https://reyad-dev.github.io/blocks-code/blocks/cta/quote-builder/) | CTA section | Instant estimate with odometer total | React |
| [Scroll Counters](https://reyad-dev.github.io/blocks-code/blocks/stats/scroll-counters/) | Stats section | Count-up or scroll-scrubbed metrics | React |
| [Spring FAQ](https://reyad-dev.github.io/blocks-code/blocks/faq/spring-accordion/) | FAQ section | Spring accordion with search highlight | React |
| [Giant Wordmark Footer](https://reyad-dev.github.io/blocks-code/blocks/footer/giant-wordmark/) | Footer | Fitted wordmark that lifts and glows under the cursor | React |
| [Cycling Logo Wall](https://reyad-dev.github.io/blocks-code/blocks/logos/cycling-wall/) | Logo cloud | Brands swap out of a blur while a spotlight lights the grid lines | React |
| [Marquee Testimonial Wall](https://reyad-dev.github.io/blocks-code/blocks/testimonials/marquee-wall/) | Testimonials section | Counter-scrolling review columns, marker-sweep highlights | React |
| [Compare Table Pricing](https://reyad-dev.github.io/blocks-code/blocks/pricing/compare-table/) | Pricing section | Gliding plan column, rolling prices, differences-only filter | React |
| [Morph Cursor](https://reyad-dev.github.io/blocks-code/blocks/cursor/morph-cursor/) | Cursor effect | Ring snaps around buttons, label bubble over media, caret over text | React |

## Quick start

```bash
git clone https://github.com/reyad-dev/blocks-code.git
cd blocks-code
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run validate` | Checks every block: defaults in sync, template keys, self-contained imports |
| `npm run build` | Runs validate, then type-check, then the static build into `dist/` |
| `npm run new:block -- hero/my-idea section` | Scaffolds a new block |

## Use a block in your project

**Option 1: shadcn CLI**
```bash
npx shadcn@latest add https://reyad-dev.github.io/blocks-code/r/kinetic-aurora.json
```

**Option 2: copy the code.** Open a block, tweak it, press **Code → Copy code**, then run `npm i framer-motion`. Requires Tailwind CSS v4 (container queries are built in).

**Option 3: ask your AI agent.** Press **Prompt**, pick your stack, copy, and paste it into Claude Code, Cursor or v0.

## How it works

Every block is a folder. One source produces all three outputs:

```
src/blocks/<category>/<slug>/
├── block.json   ← name, tags, options (colors, text, ranges, toggles), brand-token bindings, Arabic copy
├── block.tsx    ← the live component, which is also the exported React code
├── prompt.md    ← AI brief written as a template: {{=headline}}, {{#if showBadge}}…{{/if}}
└── code/        ← extra languages as templates (html.html, vue.vue, flutter.dart…)
```

```
block.json values ─┬─► block.tsx  ──► live preview  +  React code (the same file, values injected)
                   ├─► prompt.md  ──► AI prompt for the chosen stack
                   └─► code/*     ──► HTML, Vue, Svelte, Flutter…
```

Adding a new language to any block means dropping one file in its `code/` folder.

## Add your own block

```bash
npm run new:block -- features/orbit-grid section
```

Then design `block.tsx`, keep its `defaults` in sync with `block.json`, write the prompt, and run `npm run validate`. The full contract is in [PROJECT.md](PROJECT.md), and an AI-agent procedure lives in [.claude/skills/add-block](.claude/skills/add-block/SKILL.md). Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Deploy

The build is plain static files, so it runs anywhere:

| Host | Setup |
|---|---|
| **GitHub Pages** | Already wired: `.github/workflows/deploy-github-pages.yml` deploys on every push to `main`. |
| **Vercel** | Import the repo. Astro is auto-detected. Set `SITE_URL` to your domain. |
| **Cloudflare Pages** | Framework preset Astro, build `npm run build`, output `dist`. Or run `npx wrangler deploy`. |
| **cPanel** | Upload `dist/` to `public_html/`, or run the "Deploy to cPanel (FTP)" workflow. `.htaccess` is included. |

## Tech stack

[Astro](https://astro.build) (static output) · [React](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Framer Motion](https://motion.dev) · [Shiki](https://shiki.style) · [Zod](https://zod.dev) validation

## Roadmap

- HTML, Vue and Svelte variants for every block
- More blocks: forms, timelines, team grids, blog cards
- A text-color brand token for every block, plus light brand presets
- AI remix ("make it brutalist") through an optional Cloudflare Worker

See the full roadmap and project state in [PROJECT.md](PROJECT.md).

## Author

Built by **Mohamed Reyad (@reyad-dev)**: developer, designer and vibe coder. [GitHub](https://github.com/reyad-dev)

If ReyadBlocks saves you time, a ⭐ helps others find it.

## License

[MIT](LICENSE) © Mohamed Reyad
