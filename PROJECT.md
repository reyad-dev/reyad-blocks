# Blocks Code: project state

> **Single source of truth.** Read this first in every session; update it at the end of every session.
> Status legend: ✅ done · 🟡 partial · ⬜ todo · 💡 idea (not committed)

**Owner / author:** Reyad · GitHub `reyad-dev` · Repo: https://github.com/reyad-dev/blocks-code · Live: https://reyad-dev.github.io/blocks-code/

**بالعربي باختصار:** مكتبة بلوكس وكومبوننتس متحركة ومبتكرة. كل بلوك له معاينة لايف، وتحته زرارين: **البرومت** لأي AI agent، و**الكود** الجاهز. فيه كمان:
- **Studio Dock** عام، منه تتحكم في ألوان البراند، وإحساس الحركة (هادي / حيوي / مجنون)، والعربي RTL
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
- The resolution chain lives in `src/lib/resolve.ts` (`baseValues`). Playground state = `{...base, ...overrides}`. Reset clears the overrides.
- Template tags: `{{=key}}`, `{{#if}}…{{else}}…{{/if}}`, `{{#unless}}`, `{{#eq k "v"}}`.
- Share links carry the diff from **plain defaults**, so they work for anyone.

## 3. File map

```
PROJECT.md · CLAUDE.md · README.md (EN, SEO) · README.ar.md (AR) · CONTRIBUTING.md · LICENSE (MIT, Reyad)
.claude/skills/add-block/       procedure for adding blocks / variants
.github/workflows/              deploy-github-pages.yml · deploy-cpanel.yml
.github/ISSUE_TEMPLATE/         block-request.yml
docs/screenshots/               README images
astro.config.mjs                SITE_URL / BASE_PATH env, sitemap (excludes /builder, /og)
public/                         favicon.svg · og.png (1200×630) · .htaccess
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
    StudioDock.tsx    floating dock: Brand panel, Calm/Lively/Wild, EN/عربي, Page count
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
| **GitHub Pages** (live) | The workflow runs on push to `main` and sets `BASE_PATH=/<repo>` and `SITE_URL`. Pages source is "GitHub Actions". |
| **Vercel** | Import the repo and set the `SITE_URL` env. |
| **Cloudflare** | Pages preset Astro, or `npx wrangler deploy` (`wrangler.jsonc`). |
| **cPanel** | Upload `dist/*`, or run the FTP workflow (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, optional `FTP_DIR`). |

Local test of a subfolder build on Windows Git Bash needs `MSYS_NO_PATHCONV=1`, otherwise `/blocks-code` turns into a Windows path.

## 6. Site design language

- Paper `#E7EAF0`, ink `#161B2E`, cobalt `#2F4BFF`, plates `#0C0F1F`. The blocks carry the color.
- Type: Unbounded (display, variable), Onest (UI), JetBrains Mono (code), IBM Plex Sans Arabic (RTL previews).
- Signature moments: the variable-weight kinetic headline, and the floating Studio Dock.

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
| buttons/action-states | component | loading/success label replacement | React | yes |
| inputs/floating-field | component | floating labels and focus treatment | React | yes |
| inputs/search-select | component | searchable popover and rotating chevron | React | yes |
| forms/choice-controls | component | checkbox tick and switch thumb | React | yes |
| navigation/sliding-tabs | component | shared pill or underline | React | yes |
| navigation/action-dropdown | component | action menu reveal | React | yes |
| overlays/confirm-dialog | component | native modal reveal | React | yes |
| feedback/toast-stack | component | toast entrance, dismissal and reflow | React | yes |
| hero/particle-bloom | section | canvas particle word, pointer repulsion field, click burst | React | ✅ |
| hero/xray-lens | section | clip-path lens over a pixel-aligned blueprint layer, idle orbit, full toggle | React | ✅ |
| hero/orbit-carousel | section | tilted 3D card ring, drag inertia, hover slow-down, depth shading | React | ✅ |
| buttons/hold-confirm | component | press-and-hold fill + ring, tension shake, confetti | React | ✅ |
| buttons/signature-set | component | 6 exports: beam, shimmer, push, glow track, arrow fill, text roll | React | ✅ |
| cards/holo-foil | component | 3D tilt, angle-driven foil/glare, idle sway, spring flip | React | ✅ |
| text/flip-rotator | component | staggered 3D letter flip, spring width morph, countdown underline | React | ✅ |
| navigation/morph-navbar | component | scroll shrink/hide, shared-layout hover, pill-to-panel menu | React | ✅ |

## 8. Status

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
| buttons/action-states | Button | primary/outline/ghost, sizes, disabled/loading/success, native attributes and refs |
| inputs/floating-field | FloatingField | native text/email/password, labels, validation, password visibility, controlled/uncontrolled input |
| inputs/search-select | SearchSelect | controlled values, local search, keyboard listbox, empty state and optional form name |
| forms/choice-controls | Checkbox, Switch | native form inputs, keyboard interaction, controlled/uncontrolled state and disabled support |
| navigation/sliding-tabs | Tabs | controlled panels, pill/underline variants, roving focus and RTL arrows |
| navigation/action-dropdown | DropdownMenu | caller-owned action callbacks, enabled-item keyboard navigation and dismissal |
| overlays/confirm-dialog | ConfirmDialog | native modal top layer, explicit Tab wrapping, cancellation and confirmation callbacks |
| feedback/toast-stack | ToastStack, ToastMessage | controlled notifications, status/alert announcements, manual/automatic dismissal and pause on focus/hover |

- All additions include editable English/Arabic copy, color/motion tokens, self-contained source, separate demo exports and rebuilding prompts. Existing registry, code/prompt export and page-builder discovery handle them automatically. No new dependencies or remote assets.
- Demo operations are local previews: button states do not save data; input validation sends nothing; the confirmation deletes nothing; menus report selection and toasts preview messages. Applications connect their own callbacks.
- New components use a restrained shared dark palette and compact demonstrations of controls and states. The original library layout and original block source files remain intact.
- Verification: 24-block contract validation, Astro type checking (zero errors) and static build pass. Browser tests cover button loading/success/reset, invalid/valid forms and password visibility, searchable select/empty state/Escape, native checkbox/switch keyboard toggles, dropdown actions and trigger dismissal, LTR/RTL tab arrows, modal Tab wrapping/Escape/focus restoration/confirmation and toast expiry/focus pause/stack cap/manual dismissal. All eight new stages fit a 320px Arabic viewport without internal horizontal overflow. An audit confirms all 51 files from the preceding 16 blocks remain byte-for-byte unchanged; the restored gallery, header, Studio Dock and preceding playground grid fix also match their restored baseline. Preview image: `docs/screenshots/core-components-preview.jpg`.

### Spatial signature collection (2026-10-22)

Three original architectural blocks bring the library to **16 blocks**. A dedicated collection above the existing gallery makes them immediately discoverable without duplicate previews. Search and tag filters cover the collection.

| id | signature interaction | studio support |
|---|---|---|
| features/spatial-project-reel | three distinct SVG architectural worlds, cinematic switching, expandable concept dossiers | color/text tokens, motion duration, Arabic main copy |
| features/blueprint-reveal | aligned drawing/material comparison, native keyboard slider, inspectable notes and reset | color/text tokens, starting split, annotations, motion duration, Arabic main copy |
| features/material-light-lab | three material finishes, 2700–6500 K light study, light switch and local JSON specification export | color/text tokens, initial material/temperature, motion duration, Arabic main copy |

- Direction: graphite `#080C12`, slate `#10151D`, champagne `#D6B98C`, silver blue `#A9C6D9`, pearl `#F3F2EE`. Inherited Onest / IBM Plex Sans Arabic typography. Large architectural scenes carry the design; controls remain restrained. Motion responds to selections, with no autoplay loops.
- All three are self-contained React + Framer Motion blocks with configurable rebuilding prompts, page-builder/export support and shadcn registry entries. Artwork is local SVG/CSS. Fixed concept datasets and technical notes remain English.
- A single explicit mobile column fixes the playground's implicit grid track overflowing at narrow widths.
- Validation: 16-block contract validation, Astro checks and static build pass. Browser checks cover project navigation/details, keyboard comparison/reset/notes, material/light controls, save confirmation and Arabic previews. The automation download-event listener did not return a file path; the save handler and on-page confirmation were verified.

### Dubai exhibition collection (2026-10-22)

Six additional self-contained React blocks are available in the gallery, playground, page builder, ZIP exports and shadcn registry (13 blocks total):

| id | signature interaction | studio support |
|---|---|---|
| hero/holographic-portal | 3D pavilion tilt, four HUD hotspots, orbit rings, configurable season countdown | brand/text tokens, loop duration, Arabic main copy |
| hero/dual-marquee-expo | counter-scrolling event columns, live Dubai clock, event metrics, downloadable HTML capabilities deck | brand/text tokens, loop duration, Arabic main copy |
| features/expo-services-bento | exploded blueprint, AV toggles, radar, NFC scan simulation, approval sequence | brand/text tokens, loop duration, Arabic main copy |
| features/venue-command-center | five morphing floorplans, inspectable zones, laser scan, venue telemetry | brand/text tokens, loop duration, Arabic main copy |
| features/turnkey-execution-timeline | five stage schematics, keyboard tabs, animated deliverable checklists | brand/text tokens, loop duration, Arabic main copy |
| cta/exhibition-configurator | area/type/add-on/venue configuration, reactive SVG, estimates, validated brief download | brand/text tokens, loop duration, Arabic main copy |

- English remains the default; fixed technical datasets stay English when the main copy switches to Arabic.
- Venue figures, portfolio examples, approvals and scan telemetry are explicitly illustrative. Countdown date and allocation are configurable.
- The static configurator downloads a JSON brief and does not transmit leads. A real agency submission needs a configured backend.
- Each block includes an independent, parameterized rebuilding prompt. No remote image/font assets or additional runtime packages.
- Verification: block validation, Astro type checking and static build; browser checks for portal hotspots/mobile preview, venue switching, keyboard timeline navigation, configuration estimates and brief confirmation.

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
3. 🟡 More blocks: ✅ navbar (morphing pill), ✅ cards (holographic tilt). Still todo: footer (giant interactive wordmark), FAQ (spring accordion), logo cloud, stats (scroll-scrubbed counters), gallery (shared-layout lightbox), cursor follower.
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
- **2026-10-24 · Motion signature additions:** 3 heroes (particle-bloom, xray-lens, orbit-carousel), hold-confirm, signature-set (6 buttons), holo-foil card, flip-rotator, morph-navbar; README rows; CDP browser verification EN/AR, desktop/mobile.
- **2026-10-23 · Core components correction:** reverted the last revision's changes to existing UI, archived its six specialized demos and added eight frequently reused website primitives with native behavior and reusable exports.
- **2026-10-22 · Spatial collection:** added three original architecture/material blocks, a featured gallery collection and a narrow-playground grid correction.
- **2026-10-22 · Dubai collection:** added six configurable exhibition blocks, their React sources and prompts; verified static registry/build and interactive browser flows.
- **2026-10-21 · S1:** architecture, scaffold, 7 blocks, docs, skill, deploy configs.
- **2026-10-21 · S2:** Studio Dock (brand / feel / RTL), Page Builder + ZIP, search, shadcn registry, full SEO, README EN/AR, pushed to GitHub + Pages.
