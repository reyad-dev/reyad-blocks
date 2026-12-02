# Contributing to Reyad Blocks

Thanks for helping. New blocks, language variants and fixes are all welcome.

## The bar for a new block
- **One signature motion idea:** the reason the block exists. A fade-up alone doesn't count.
- **Interaction that answers the user:** hover, drag, scroll or pointer.
- **Respects `prefers-reduced-motion`.**
- **Container queries** (`@container`, `@md:`…) instead of viewport breakpoints, so the playground's device toggle works.
- **Self-contained:** `block.tsx` imports only `react` plus the dependencies declared in `block.json`. No external images or fonts.

## Steps
1. `npm run new:block -- <category>/<slug> <section|component>`
2. Build `block.tsx`. Keep `defaults` (between the `@options` markers) identical to `block.json` option defaults.
3. Write `prompt.md` as a brief another AI agent can follow. Use exact numbers for motion. Every option must appear through the template tags.
4. Optional: bind colors to brand tokens (`"token": "primary"`), mark motion ranges (`"motionRole": "duration" | "intensity"`), add Arabic copy under `i18n.ar`, and add language variants in `code/`.
5. Run `npm run validate` and `npm run build`.
6. Open a pull request with a short screen recording.

## Language variants
Drop `code/<stem>.<ext>` into a block (for example `vue.vue`, `svelte.svelte`, `flutter.dart`). If the stem or extension is new, add it to `src/lib/languages.ts`.

Template tags: `{{=key}}`, `{{#if key}}…{{else}}…{{/if}}`, `{{#unless key}}…{{/unless}}`, `{{#eq key "value"}}…{{/eq}}`.
