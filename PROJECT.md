# Reyad Blocks (formerly Blocks Code): project state

> **Single source of truth.** Read this first in every session; update it at the end of every session.
> Status legend: ✅ done · 🟡 partial · ⬜ todo · 💡 idea (not committed)

**Owner / author:** Reyad · GitHub `reyad-dev` · Repo: https://github.com/reyad-dev/reyad-blocks · Live: https://blocks.reyad.site/

**بالعربي باختصار:** مكتبة بلوكس وكومبوننتس متحركة ومبتكرة. كل بلوك له معاينة لايف، وتحته زرارين: **البرومت** لأي AI agent، و**الكود** الجاهز. فيه كمان:
- **Studio** عام، منه تتحكم في ألوان البراند، وإحساس الحركة (هادي / حيوي / مجنون)، والعربي RTL
- **Page Builder** يجمّع البلوكس ويصدّر برومت واحد أو ZIP
- **shadcn registry**
- **SEO** كامل

الموقع static بالكامل، فيشتغل على GitHub Pages و Vercel و Cloudflare و cPanel.

---

## 1. Vision

- **Who:** Reyad (vibe-coding developer + designer, Arabic speaker) and anyone like them.
- **Job:** browse creative, motion-first UI blocks, tweak them live, then either copy the **prompt** for an AI agent (Claude Code, Cursor, v0…) or copy the **real code**.
- **Design bar:** creative, innovative, heavy on purposeful motion. Nothing traditional. Framer Motion by default.
- **Owner scope preference (2026-10-23):** component additions must preserve existing blocks, gallery order/layout, header and Studio Dock. Prioritize frequently reused website primitives with named reusable exports, native form behavior and caller-owned callbacks. Avoid product-specific demo screens.
- **Future:** many languages per block, and the owner keeps feeding new blocks.

## 2. Architecture (decided)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Astro 7**, `output: "static"` | Plain `dist/` runs on any host. React islands only where interactive. |
| UI islands | React 19 | Framer Motion ecosystem. |
| Styling | Tailwind CSS v4 | Blocks use **container queries** so the device toggle works. |
| Motion | `framer-motion` 14 | Requested by owner. |
| Highlighting | Shiki (lazy) | Any future language highlights. |
| Block data | Folder per block: JSON meta + TSX + MD prompt + code templates | AI- and human-friendly, validated by Zod. |
| Global state | `src/lib/studio.ts`: `useSyncExternalStore` + localStorage | Shared across all islands and tabs, with no framework store. |
| SEO | `@astrojs/sitemap`, canonical, OG/Twitter, JSON-LD, robots endpoint, `og.png` | |

### Core mechanism: one source, three outputs
```
defaults (block.json) → lang (i18n.ar) → brand tokens (option.token) → motion feel (option.motionRole) → viewer overrides
        = values ─┬─► block.tsx  → PREVIEW  +  REACT CODE (same source, values injected between @options markers)
                  ├─► prompt.md  → AI PROMPT (template + {{=stack}} + RTL section when Arabic)
                  └─► code/*     → OTHER LANGUAGES (HTML-escaped for markup)
```
- The resolution chain lives in `src/lib/resolve.ts` (`baseValues`). Playground state = `{...base, ...overrides}`. Playground Reset clears the current block’s overrides. Studio Reset to defaults restores the global colors, motion and preview language while keeping the Page Builder list.
- Template tags: `{{=key}}`, `{{#if}}…{{else}}…{{/if}}`, `{{#unless}}`, `{{#eq k "v"}}`.
- Share links carry the diff from **plain defaults**, so they work for anyone.

## 3. File map

```
PROJECT.md · CLAUDE.md · README.md (EN, SEO) · README.ar.md (AR) · CONTRIBUTING.md · LICENSE (MIT, Reyad)
.claude/skills/add-block/       procedure for adding blocks / variants
.github/workflows/              azure-static-web-apps.yml · deploy-cpanel.yml
.github/ISSUE_TEMPLATE/         block-request.yml
docs/screenshots/               README images
astro.config.mjs                SITE_URL / BASE_PATH env, sitemap (excludes /builder, /og)
public/                         favicon.svg · og.png (1200×630) · .htaccess · staticwebapp.config.json
src/
  blocks/<category>/<slug>/     block.json · block.tsx · prompt.md · code/<stem>.<ext>
  lib/
    types.ts        OptionDef (+token, motionRole), BlockMeta (+i18n), BlockData
    registry.ts     build-time discovery + Zod validation + unique slugs (server only)
    studio.ts       global store: brand, feel, lang, page[]; BRAND_PRESETS; addToPage
    resolve.ts      baseValues() + diff()
    template.ts     template engine, escapeHtml, referencedKeys
    react-export.ts injects values into block.tsx
    shadcn.ts       registry item / index JSON
    zip.ts          dependency-free ZIP writer
    languages.ts    ext→shiki, stem→label, STACKS
    site.ts         SEO identity (name, author Reyad, repo, keywords)
    highlight.ts · components.ts
  components/
    StudioSettings.tsx    shared Studio settings dialog
    StudioDock.tsx        floating brand, motion, language and Page Builder controls
    BackToTop.astro       standalone back-to-top control in the bottom-right corner
    BlockShowcase.tsx gallery item (+ Add to page)
    Playground.tsx    device, Replay, Remix, Reset, Share, Add to page, controls, output
    PageBuilder.tsx   Reorder list (drag + ↑↓), stacked preview, page prompt, ZIP export
    OutputPanel.tsx   prompt (stack picker, RTL) / code (variants, npm + shadcn install chips)
    Controls.tsx · CodeView.tsx · Stage.tsx (dir/lang aware) · KineticTitle.tsx · ui.tsx
  pages/
    index.astro (search + tag filter, ItemList JSON-LD) · blocks/[category]/[slug].astro (SoftwareSourceCode JSON-LD)
    builder.astro (noindex) · og.astro (OG source, noindex) · 404.astro
    r/[name].json.ts · r/registry.json.ts (shadcn) · robots.txt.ts
scripts/ new-block.mjs · validate-blocks.mjs
```

## 4. Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server, http://localhost:4321 |
| `npm run new:block -- hero/my-idea section` | Scaffold a block |
| `npm run validate` | Defaults sync, template keys, self-contained imports |
| `npm run build` | validate + astro check + build |
| `npm run build:fast` | Build only |

## 5. Deploy

| Host | How |
|---|---|
| **Azure Static Web Apps** | `.github/workflows/azure-static-web-apps.yml` builds with Node 24 + `SITE_URL` (`https://blocks.reyad.site`) and uploads `dist/` via `skip_app_build: true` using secret `AZURE_STATIC_WEB_APPS_API_TOKEN_VICTORIOUS_SKY_0E5087100`. `public/staticwebapp.config.json` configures `/_astro/*` immutable caching and `/404.html`. |
| **GitHub Pages** | Removed `.github/workflows/deploy-github-pages.yml` in commit `15054fb` (recoverable from git history if needed). |
| **Vercel** | Import the repo and set the `SITE_URL` env. |
| **Cloudflare** | Pages preset Astro, or `npx wrangler deploy` (`wrangler.jsonc`). |
| **cPanel** | Upload `dist/*`, or run the FTP workflow (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, optional `FTP_DIR`). |

Local test of a subfolder build on Windows Git Bash needs `MSYS_NO_PATHCONV=1`, otherwise `/blocks-code` turns into a Windows path.

## 6. Site design language

- Paper `#E7EAF0`, ink `#161B2E`, cobalt `#2F4BFF`, plates `#0C0F1F`. The blocks carry the color.
- Type: Unbounded (display, variable), Onest (UI), JetBrains Mono (code), IBM Plex Sans Arabic (RTL previews).
- Signature moments: the variable-weight kinetic headline and the animated block previews.

## 7. Block inventory

| id | kind | signature motion | variants | tokens / motion / ar |
|---|---|---|---|---|
| hero/kinetic-aurora | section | word stagger, aurora drift, magnetic CTA, spotlight | React, HTML | ✅ |
| features/bento-spotlight | section | border glow, 3D tilt, 4 mini-illustrations | React | ✅ |
| pricing/rolling-pricing | section | billing pill, rolling digits, conic border | React | ✅ |
| testimonials/swipe-deck | section | drag stack, autoplay | React | ✅ (quotes stay English) |
| cta/velocity-marquee | section | scroll-velocity marquee + skew | React | ✅ |
| buttons/liquid-magnet | component | magnetic, liquid fill, ripple | React, HTML | ✅ |
| text/decode-scramble | component | character decode | React, HTML | ✅ |
| inputs/floating-field | component | floating labels and focus treatment | React | yes |
| inputs/search-select | component | searchable popover and rotating chevron | React | yes |
| forms/choice-controls | component | checkbox tick and switch thumb | React | yes |
| hero/particle-bloom | section | canvas particle word, pointer repulsion field, click burst | React | ✅ |
| hero/xray-lens | section | clip-path lens over a pixel-aligned blueprint layer, idle orbit, full toggle | React | ✅ |
| hero/orbit-carousel | section | tilted 3D card ring, drag inertia, hover slow-down, depth shading | React | ✅ |
| hero/launch-countdown | section | 3D split-flap digits, rotating rays, waitlist morph | React | ✅ |
| hero/showcase-columns | section | counter-scrolling card columns, hover ease, drawn underline | React | ✅ |
| features/live-bento | section | live micro-demos in every tile | React | ✅ |
| features/hotspot-explorer | section | spring spotlight, hotspots, auto-tour | React | ✅ |
| features/process-steps | section | SVG shape morph, rolling number, timer tabs | React | ✅ |
| features/compare-slider | section | spring clip before/after, teaching sweep | React | ✅ |
| features/product-customizer | section | liquid color pour, finish/size/engraving | React | ✅ |
| features/gallery-lightbox | section | shared-element lightbox, filter reflow, swipe | React | ✅ |
| cta/quote-builder | section | odometer total, selection ring, line-item reflow | React | ✅ |
| stats/scroll-counters | section | count-up or scroll-scrubbed wave, bars, badges | React | ✅ |
| faq/spring-accordion | section | spring accordion, search highlight | React | ✅ |
| footer/giant-wordmark | section | fitted wordmark, letter lift wave, spotlight fill | React | ✅ |
| buttons/hold-confirm | component | press-and-hold fill + ring, tension shake, confetti | React | ✅ |
| buttons/signature-set | component | 6 exports: beam, shimmer, push, glow track, arrow fill, text roll | React | ✅ |
| cards/holo-foil | component | 3D tilt, angle-driven foil/glare, idle sway, spring flip | React | ✅ |
| text/flip-rotator | component | staggered 3D letter flip, spring width morph, countdown underline | React | ✅ |
| navigation/morph-navbar | component | scroll shrink/hide, shared-layout hover, pill-to-panel menu | React | ✅ |
| logos/cycling-wall | section | blur-rise logo swap (random or diagonal wave), grid-line spotlight | React | ✅ |
| testimonials/marquee-wall | section | counter-scrolling review columns, eased hover stop, marker sweep | React | ✅ |
| pricing/compare-table | section | gliding plan column, rolling prices, drawn checks, differences filter | React | ✅ |
| cursor/morph-cursor | component | spring ring + comet trail, snap-to-target, label bubble, text caret | React | ✅ |
| buttons/border-pulse | component | bottom stroke laser sweep, breathing glow pulse | React | ✅ |
| hero/reelmark | section | curved video carousel (DOM-driven, pauses off-screen), cylindrical card projection; exports ReelmarkNav, ReelCarousel | React | ✅ |
| features/scroll-expand | section | scroll-driven clip-path expand, media scale zoom | React | ✅ |

## 8. Status

### Mobile + header category pass (2026-11-29)

- **hero/orbit-carousel arrows fixed:** the blurred floor glow (`top-[86%] h-24`) hung below the stage and sat on top of the Prev/Next buttons, so real clicks hit the glow. Glow is now `pointer-events-none`; the button row is `relative z-10`.
- **Prompt/Code drawer on mobile:** the component gallery grid had no explicit column, so the `auto` track grew to the longest code line (article measured 2848px on a phone). Grids are `grid-cols-1` + `min-w-0` items (gallery, page builder). CodeView height is `min(560px, 60dvh)`, prompts (markdown) wrap instead of scrolling sideways, smaller padding/font under 640px.
- **Header category strip:** second header row lists every category by name (Hero sections, Logo clouds, Features… | Buttons, Text effects, Cards…) with counts, grouped under Sections / Components; horizontally scrollable on phones; scroll-spy highlights the category in view and centers its chip. Anchor `scroll-mt` and sticky sidebars moved down for the taller header.
- **features/bento-spotlight:** 28 equalizer bars forced a 386px minimum width; bars now flex/shrink and the grid is `grid-cols-1`.
- **Lazy loading:** mount margin 500px, unmount 1000px (was 600/1600). Measured on a phone-width window: 1 block mounted on load, 2–3 at rest anywhere on the page.
- Verification: all 37 blocks scanned at 454px and 360px preview width with no text escaping the frame; no page-level horizontal scroll; real mouse click on the orbit arrows moves the ring; no console errors; `npm run build` passes.

### Isolation + lazy loading pass (2026-11-28)

- **Stage is a sealed box:** `isolate` + `contain: layout paint` on the preview frame, so a block's `fixed`/`sticky` layers and z-index stacks resolve against the preview, never the site header. Clicks on a block's `#…` links are cancelled at the frame (capture), so demo nav links never re-hash or scroll the host page.
- **Lazy gallery:** `Stage lazy` mounts a block ~600px before it enters the viewport and unmounts it once it is ~1600px away (keeps the measured height, no layout jump). Used by the gallery and the page builder; the playground stays eager. Gallery islands hydrate with `client:visible={{ rootMargin: "400px" }}`. Measured: 1 block running on first load (was all visible ones forever), max 4 after scrolling the whole page.
- **hero/reelmark rewrite:** split into `ReelmarkNav` (own top bar, new `showNav` toggle + `brand` option), `ReelCarousel` and the hero. Removed the global `<style>` (`@import` + `.font-handwriting/.font-headline` classes leaked into the site); fonts now load via React 19 hoisted `<link precedence>` and apply inline. Viewport breakpoints → container queries; hard-coded text colors now follow `text`. Carousel writes transforms to the DOM from one rAF loop (no React render per frame) and pauses loop + videos off-screen; videos `preload="none"`.
- **features/scroll-expand:** viewport breakpoints → container queries; badge follows `accent`; visual option edits now redraw immediately instead of waiting for a scroll.
- **Container-query bug in 6 blocks:** responsive classes sat on the `@container` element itself, which never matches its own query (signature-set, velocity-marquee, choice-controls, floating-field, search-select, scroll-expand). Moved to an inner element.
- Verification: 37-block validation, Astro check 0 errors, static build. Headless Chrome: lazy mount counts, reelmark hash link leaves URL unchanged, no leaked `<style>`, site header still `sticky`, 420px no horizontal overflow, no console errors.

### Roadmap blocks II (2026-10-25)

Library: **39 blocks**. Four roadmap blocks added; new categories `logos` (after hero) and `cursor` (after cards) in `CATEGORY_ORDER`.

| id | reusable exports | notes |
|---|---|---|
| logos/cycling-wall | Wordmark | No images: glyph + type treatment hashed from each name. Swaps pause on hover and off-screen; wall is `aria-hidden` with an sr-only brand list. |
| testimonials/marquee-wall | ReviewCard, parseReviews | Reviews as `Name \| Role \| Quote` lines, `*phrase*` = highlight; Arabic copy covers all quotes. Pause toggle (WCAG 2.2.2). |
| pricing/compare-table | RollingNumber, parseRows | Real `<table>`; one measured highlight animates left/width. Narrow: plan picker + `table-auto` (fixed layout starved the single visible column). |
| cursor/morph-cursor | MorphCursor | Opt-in via `data-cursor-snap`, `data-cursor="Label"`, `data-cursor-text`. Fine pointers only; layers anchored to physical left so RTL lines up. |

- Verification: 39-block validation, Astro check (0 errors), static build. Headless Chrome (CDP): cursor snap outline + label bubble, pricing yearly roll ($24→$20), hover glide to plan 3, differences filter 13→10 rows, 420px pricing column width, no console errors.

### Generic rewrite + roadmap blocks (2026-10-25)

Library: **35 blocks**. Nine niche blocks were replaced by generic ones, and three roadmap blocks were added (new categories `stats`, `faq`, `footer` in `CATEGORY_ORDER`). The home page "New in the studio" collection now features particle-bloom, xray-lens and orbit-carousel.

| replaces | new id | reusable exports / notes |
|---|---|---|
| hero/holographic-portal | hero/launch-countdown | FlipDigit, useCountdown. Empty `targetDate` = rolling 12-day demo. |
| hero/dual-marquee-expo | hero/showcase-columns | Columns loop on motion values; hover eases speed. |
| features/expo-services-bento | features/live-bento | Six working micro-demos (chart scrub, gauge, switch flow, globe, scan, orbit). |
| features/venue-command-center | features/hotspot-explorer | `imageUrl` + `positions` make it work for any screenshot/product. |
| features/turnkey-execution-timeline | features/process-steps | 72-point polar shapes so SVG paths morph cleanly. |
| cta/exhibition-configurator | cta/quote-builder | RollingNumber. Services/add-ons as `name:price` text. |
| features/blueprint-reveal | features/compare-slider | CompareSlider. Transparent native range = drag + touch + keys. |
| features/material-light-lab | features/product-customizer | Liquid color pour, finish sheens, size spring, live engraving. |
| features/spatial-project-reel | features/gallery-lightbox | Shared-element lightbox, filter reflow, swipe. |
| roadmap | faq/spring-accordion | SpringAccordion. Search filters + highlights; state keyed by question. |
| roadmap | stats/scroll-counters | `trigger`: inview count-up or scroll-scrubbed. |
| roadmap | footer/giant-wordmark | Wordmark measured and fitted to width (capped at 24% of width); per-letter offset spotlight. |

- Verification: 35-block validation, Astro check (0 errors) and static build. Headless Chrome checks at 1400/420px and Arabic: lightbox open/next, color pour + finish + size + engraving, FAQ search highlight, footer lift/spotlight, flip digits, no console errors. Fixed during review: oversized customizer SVG, wrapping gallery chips, truncated showcase titles, jagged bento chart, footer lift clipping and oversized short wordmarks.

### Motion signature additions (2026-10-24)

Eight new motion-first blocks bring the library to **32 blocks**: 3 heroes, 2 button blocks (7 reusable buttons), a card, a text effect and a navbar. Only new folders plus README rows were added; existing block sources, gallery, header and Studio Dock are untouched.

| id | reusable exports | notes |
|---|---|---|
| hero/particle-bloom | default | Canvas 2D, sampled from the word in the section font (Arabic works via canvas `direction`). Pauses off-screen; reduced motion draws one static frame. |
| hero/xray-lens | default | Same `Layer` rendered twice (surface + `inert` blueprint), so the lens is pixel-aligned in LTR and RTL. Blueprint headline is a `div` to keep one h1. |
| hero/orbit-carousel | default | One rAF loop handles idle spin and fling inertia; Prev/Next buttons for keyboard; stage height scales with the ring on narrow containers. |
| buttons/hold-confirm | HoldToConfirm | Pointer + Space/Enter hold, caller-owned `onConfirm`, live-region announcement. |
| buttons/signature-set | BeamButton, ShimmerButton, PushButton, GlowTrackButton, ArrowFillButton, TextRollButton | Native button attributes forwarded; color props never reach the DOM; text roll goes word-by-word for Arabic. |
| cards/holo-foil | HoloCard | Arbitrary front/back content, `aria-pressed` flip. |
| text/flip-rotator | WordRotator | Pause control (WCAG 2.2.2); whole-word flips for joined scripts. |
| navigation/morph-navbar | MorphNavbar | Caller passes `compact`/`hidden` from its own scroll logic; Escape + focus management for the menu. |

- Verification: 32-block validation, Astro check (0 errors, 0 warnings) and static build pass. Headless Chrome (CDP) checks against `astro preview` at 1400px and 420px, EN and AR, with no console errors: particle repulsion and burst, lens hover and blueprint toggle, hold progress → done + confetti, navbar compact (600px) / hidden (−96px) / revealed on scroll up, mobile menu open, RTL lens alignment (fixed missing physical insets on the lens chrome).

### Core website components (2026-10-23)

Eight additions bring the library to **24 blocks**, including **10 components**. The earlier six specialized component demos were archived outside the registry. Their gallery promotion, category filters, header changes, Studio Dock changes and Remix changes were reverted; the preceding spatial collection and playground grid correction were preserved.

| id | reusable exports | behavior |
|---|---|---|
| inputs/floating-field | FloatingField | native text/email/password, labels, validation, password visibility, controlled/uncontrolled input |
| inputs/search-select | SearchSelect | controlled values, local search, keyboard listbox, empty state and optional form name |
| forms/choice-controls | Checkbox, Switch | native form inputs, keyboard interaction, controlled/uncontrolled state and disabled support |

- All additions include editable English/Arabic copy, color/motion tokens, self-contained source, separate demo exports and rebuilding prompts. Existing registry, code/prompt export and page-builder discovery handle them automatically. No new dependencies or remote assets.
- Demo operations are local previews: button states do not save data; input validation sends nothing; the confirmation deletes nothing; menus report selection and toasts preview messages. Applications connect their own callbacks.
- New components use a restrained shared dark palette and compact demonstrations of controls and states. The original library layout and original block source files remain intact.
- Verification: 24-block contract validation, Astro type checking (zero errors) and static build pass. Browser tests cover button loading/success/reset, invalid/valid forms and password visibility, searchable select/empty state/Escape, native checkbox/switch keyboard toggles, dropdown actions and trigger dismissal, LTR/RTL tab arrows, modal Tab wrapping/Escape/focus restoration/confirmation and toast expiry/focus pause/stack cap/manual dismissal. All eight new stages fit a 320px Arabic viewport without internal horizontal overflow. An audit confirms all 51 files from the preceding 16 blocks remain byte-for-byte unchanged; the restored gallery, header, Studio Dock and preceding playground grid fix also match their restored baseline. Preview image: `docs/screenshots/core-components-preview.jpg`.

### Niche collections retired (2026-10-25)
The Dubai exhibition collection (6 blocks) and the spatial/architecture collection (3 blocks) were removed: hard-coded venues, pavilions and exhibition copy made them unusable on other sites. Each idea was rebuilt as a generic block (see the table above). They remain recoverable from git history (commit 5aca194).

### Done ✅
- **S1:** scaffold, block contract, registry, template engine, React exporter, gallery, playground, 7 blocks, scripts, skill, deploy configs.
- **S2:**
  - Studio Dock: brand tokens with 4 presets, Calm/Lively/Wild, EN/Arabic RTL.
  - Page Builder: drag plus ↑↓ reorder, page prompt, ZIP export (verified that it extracts).
  - Gallery search and tag filter (`/` shortcut).
  - shadcn registry (`/r/<slug>.json`, `/r/registry.json`).
  - SEO: meta, canonical, OG/Twitter, JSON-LD, sitemap, robots, og.png.
  - README (EN), README.ar.md, LICENSE, CONTRIBUTING, issue template, screenshots.
  - Author set to Reyad.
  - Pushed to GitHub, with Pages deployment.

### Next ⬜ (priority order)
1. ⬜ **`text` token for dark blocks** (hero, bento and pricing hard-code white), then add light brand presets.
2. ⬜ HTML variants for bento-spotlight, rolling-pricing, swipe-deck, velocity-marquee.
3. 🟡 More blocks: ✅ navbar, ✅ holo card, ✅ footer wordmark, ✅ FAQ, ✅ stats counters, ✅ gallery lightbox, ✅ logo cloud, ✅ cursor follower, ✅ testimonials wall, ✅ pricing comparison table. Still todo: contact form, timeline, team grid, blog cards, 404/empty states.
3b. ⬜ Polish pass on the remaining core primitives (inputs and form controls): they work but are visually plain.
4. ⬜ Translate the hardcoded arrays (testimonial quotes, pricing features) into options so Arabic covers everything.
5. ⬜ Builder: editing an item in the playground should update that item instead of adding a new one.
6. ⬜ Dark mode for the site chrome.
7. ⬜ Vue / Svelte variants for the top blocks.

### Ideas 💡
- AI remix ("make it brutalist") through an optional Cloudflare Worker.
- Brand import from a URL or logo.
- Per-block screenshot thumbnails and OG images.
- Favorites and collections.
- An accessibility and performance badge per block.
- Custom domain for better SEO.

## 9. Decisions log
- 2026-12-02: Public brand is **Reyad Blocks** (was the generic, unsearchable "Blocks Code"); it matches the domain `blocks.reyad.site`. Name lives in `SITE.name` (`src/lib/site.ts`); old spellings (ReyadBlocks, Blocks Code, رياض بلوكس) stay in JSON-LD `alternateName`. Search-console tokens come from build env `PUBLIC_GOOGLE_SITE_VERIFICATION` / `PUBLIC_BING_SITE_VERIFICATION`. GitHub repo is `reyad-dev/reyad-blocks` (old `blocks-code` URLs redirect).
- 2026-11-29: Azure Static Web Apps deploys prebuilt `dist/` via `skip_app_build: true` so the Node 24 build (`npm run validate && astro check && astro build` with `SITE_URL`) runs directly on the GitHub Actions runner instead of Oryx. `public/staticwebapp.config.json` handles `/_astro/*` cache headers and `/404.html`.
- 2026-11-29: The header carries a named category strip (labels in `CATEGORY_LABELS`, `Base.astro`). New categories need a friendly label there. Any CSS grid that can hold code or wide content gets an explicit `grid-cols-1` and `min-w-0` items. Decorative layers that overlap controls must be `pointer-events-none`.
- 2026-11-28: Previews are sealed (`contain: layout paint`, `isolate`, `#` links cancelled) and gallery blocks mount only near the viewport. Blocks must never inject global CSS (`<style>`, global class names); fonts load via a hoisted `<link precedence>` and apply inline.
- 2026-10-25: List-like content (reviews, table rows, brand names) lives in one textarea with a simple line syntax (`a | b | c`, `# group`, `*highlight*`) so it is editable and translatable without new option types.
- 2026-10-25: Blocks must be industry-neutral. Niche demos (exhibitions, architecture) were rebuilt as generic patterns; anything content-specific becomes an option (image URL, `name:price` lists, positions).
- 2026-10-24: Prefer reusable named exports inside a demo block (e.g. six buttons in one `signature-set`) over one block per tiny variant. Dense decorative layers (blueprint, canvas) stay `aria-hidden`/`inert`, with real copy in one accessible layer.
- 2026-10-23: Restore the pre-revision library UI and replace the six specialized component demos with eight common website primitives, following the owner's confirmed scope. Preserve original block sources and export reusable primitives separately from previews.
- 2026-10-22: Add the six Dubai concepts as reusable library blocks, with the two hero concepts as alternatives. Preserve static hosting; generate real local deck/brief downloads and distinguish sample telemetry from verified live data.
- 2026-10-21: Astro static over Next.js, for hosting portability.
- 2026-10-21: Folder-per-block over an ontology.
- 2026-10-21: React export = the preview's own source.
- 2026-10-21: Container queries instead of an iframe for device previews.
- 2026-10-21: Template delimiters `{{=…}}` / `{{#…}}` avoid clashing with Vue/Angular mustaches.
- 2026-10-21 (S2): Global studio state via `useSyncExternalStore` + localStorage. No Redux/Zustand; it keeps islands independent.
- 2026-10-21 (S2): Brand/motion/lang bindings are declared per option in `block.json`. Blocks stay unaware of the studio.
- 2026-10-21 (S2): Brand presets are dark-only until a text token exists for every block.
- 2026-10-21 (S2): License MIT; author Reyad.

## 10. Known issues / notes
- **Don't run `astro build` while `astro dev` is running** (they share `node_modules/.vite`). Fix: `npx astro dev stop`, delete `node_modules/.vite`, restart.
- Large animated layers need `will-change-transform`.
- In an automation-controlled browser, synthetic drags don't trigger Framer drag. Use the ↑↓ buttons to test reordering.
- `robots.txt` under a GitHub Pages project path (`/blocks-code/robots.txt`) isn't read by crawlers. Submit the sitemap in Google Search Console, or use a custom domain.

## 11. Session log
- **2026-12-02 · Rebrand to Reyad Blocks + SEO:** renamed site, README, OG card (regenerated `public/og.png`), demo copy; homepage eyebrow + intro name the brand; WebSite/Person JSON-LD with alternateName/sameAs; explicit robots meta; optional Google/Bing verification meta; default `site` and `homepage` now `https://blocks.reyad.site`.
- **2026-11-30 · Bilingual README overhaul & screenshot refresh:** rewrote `README.md` (default English) and `README.ar.md` (Arabic RTL) with top language-switch links, full architecture/feature walkthrough, updated `blocks.reyad.site` links, and all 37 blocks listed; regenerated `public/og.png` (now showing 37 blocks) and refreshed `docs/screenshots/library.jpg`, `playground.jpg`, and `page-builder-arabic.jpg` from the current UI.
- **2026-11-29 · Azure Static Web Apps CI/CD:** added `.github/workflows/azure-static-web-apps.yml` (Node 24 build + `skip_app_build: true` upload) and `public/staticwebapp.config.json`, configured GitHub secret `AZURE_STATIC_WEB_APPS_API_TOKEN_VICTORIOUS_SKY_0E5087100` and repo variable `SITE_URL=https://blocks.reyad.site`.
- **2026-11-29 · Mobile + header categories:** fixed orbit-carousel arrows (glow overlay), mobile prompt/code drawer blow-out, bento equalizer overflow; named category strip with scroll-spy in the header; tighter lazy-mount margins.
- **2026-11-28 · Isolation + lazy loading:** sealed Stage (contain + hash-link guard), lazy mount/unmount gallery, reelmark split + de-globalized, container-query fixes in 6 blocks.
- **2026-10-25 · Roadmap blocks II:** cycling logo wall, marquee testimonial wall, compare-table pricing, morph cursor; new `logos`/`cursor` categories; README rows; CDP checks desktop + 420px.
- **2026-10-25 · Generic rewrite:** replaced 9 niche blocks with generic equivalents, added FAQ/stats/footer, new categories, repointed the featured collection, verified EN/AR desktop/mobile.
- **2026-10-24 · Motion signature additions:** 3 heroes (particle-bloom, xray-lens, orbit-carousel), hold-confirm, signature-set (6 buttons), holo-foil card, flip-rotator, morph-navbar; README rows; CDP browser verification EN/AR, desktop/mobile.
- **2026-10-23 · Core components correction:** reverted the last revision's changes to existing UI, archived its six specialized demos and added eight frequently reused website primitives with native behavior and reusable exports.
- **2026-10-22 · Spatial collection:** added three original architecture/material blocks, a featured gallery collection and a narrow-playground grid correction.
- **2026-10-22 · Dubai collection:** added six configurable exhibition blocks, their React sources and prompts; verified static registry/build and interactive browser flows.
- **2026-10-21 · S1:** architecture, scaffold, 7 blocks, docs, skill, deploy configs.
- **2026-10-21 · S2:** Studio Dock (brand / feel / RTL), Page Builder + ZIP, search, shadcn registry, full SEO, README EN/AR, pushed to GitHub + Pages.
