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

## 8. Status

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
3. ⬜ More blocks: navbar (morphing pill), footer (giant interactive wordmark), FAQ (spring accordion), logo cloud, stats (scroll-scrubbed counters), gallery (shared-layout lightbox), cards (holographic tilt), cursor follower.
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
- **2026-10-21 · S1:** architecture, scaffold, 7 blocks, docs, skill, deploy configs.
- **2026-10-21 · S2:** Studio Dock (brand / feel / RTL), Page Builder + ZIP, search, shadcn registry, full SEO, README EN/AR, pushed to GitHub + Pages.
