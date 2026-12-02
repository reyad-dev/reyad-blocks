---
name: add-block
description: Add a new block (section or component) to the Reyad Blocks library from any input — a screenshot, a URL, pasted code in any language, a description, or "make me a creative X". Use whenever the user gives a design/code to turn into a block, asks for new blocks/sections/components, or wants a new language variant (Vue, Svelte, Flutter, HTML…) added to an existing block.
---

# Add a block to Reyad Blocks

Read `PROJECT.md` first if you have not this session. It is the source of truth for the architecture and status.

## 1. Decide identity
- `category`: reuse an existing folder in `src/blocks/` when it fits (hero, features, pricing, testimonials, cta, buttons, text, cards…). New category → also add it to `CATEGORY_ORDER` in `src/lib/registry.ts`.
- `slug`: kebab-case, descriptive of the *idea*, not generic (`kinetic-aurora`, not `hero-2`).
- `kind`: `section` (full-width page part) or `component` (button, text effect, card — rendered on a demo stage).

Scaffold: `npm run new:block -- <category>/<slug> <section|component>`

## 2. Design bar (non-negotiable)
The user wants creative, motion-rich, non-traditional work. Every block needs:
- one signature motion idea that is the reason the block exists (not just fade-ups);
- interaction that answers the user (hover, drag, scroll, pointer);
- `<MotionConfig reducedMotion="user">` or `useReducedMotion` handling;
- container queries (`@container` on root, `@md:` / `@3xl:` variants) — NOT `md:` breakpoints, so the playground device toggle works;
- no external images or fonts; decorative layers `aria-hidden` + `pointer-events-none`.
If converting someone's design, keep its layout/copy but upgrade the motion.

## 3. Files (all in `src/blocks/<category>/<slug>/`)
| File | Rules |
|---|---|
| `block.json` | name, description (one sentence, what moves), kind, tags, motion[], dependencies[], status, added, options. Option types: color (6-digit hex), text, textarea, range (min/max/step/unit), select (values), toggle. Group options: Content, Cards, Prices, Layout, Colors, Motion. |
| `block.tsx` | Self-contained React + Tailwind v4 + framer-motion. Imports only `react` + declared dependencies. Has `// @options-start` / `const defaults = {...};` / `// @options-end` with **exactly** the block.json keys and defaults. Default export takes `Partial<typeof defaults>` and does `const o = { ...defaults, ...props }`. Dynamic colors via inline `style`, not dynamic class names. |
| `prompt.md` | A brief another AI agent can follow to rebuild it in `{{=stack}}`. Sections: Target stack, Concept, Content (verbatim), Layout, Design tokens, Motion (exact numbers: durations, springs, easings), Accessibility, Deliverable. Every option must appear via the template tags. |
| `code/<stem>.<ext>` | Optional extra languages, written as templates. Stem picks the label (`html`, `vue`, `svelte`, `flutter`, `swiftui`, … see `src/lib/languages.ts`). Add a new stem/extension there if needed. |

Studio integration in `block.json`. Do this for every block:
- `"token"` on options that should follow the global brand: `background`, `surface`, `text`, `primary`, `secondary` or `tertiary` on colors, and `radius` on a range.
- `"motionRole": "duration" | "intensity"` on Motion ranges, so the Calm / Lively / Wild feel scales them.
- `"i18n": { "ar": { "<textOptionKey>": "Arabic copy" } }` for every text or textarea option (Egyptian-friendly but clear Arabic). Prefer logical classes (`ms-`, `ps-`, `text-start`) and `rtl:` variants for directional icons.

Template tags (prompt.md and code/*): `{{=key}}`, `{{#if key}}…{{else}}…{{/if}}`, `{{#unless key}}…{{/unless}}`, `{{#eq key "value"}}…{{/eq}}`. Markup languages get user text HTML-escaped automatically.

## 4. Verify
1. `npm run validate` — defaults sync, template keys, balanced tags.
2. `npx astro check` — types.
3. Open `/blocks/<category>/<slug>/` in the dev server: try desktop/tablet/mobile, Remix, every option, both tabs.

## 5. Record it
Update `PROJECT.md`: add the block to the inventory table and tick/adjust roadmap items. Keep it terse.
