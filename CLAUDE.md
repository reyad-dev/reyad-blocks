# Reyad Blocks (formerly Blocks Code): AI session rules

1. **Read `PROJECT.md` first.** It holds the vision, architecture, file map, block inventory, status and roadmap.
2. **Update `PROJECT.md` before ending a session:** inventory, status checkboxes, decisions log and a one-line session-log entry.
3. Adding or converting a block, or adding a language variant: follow `.claude/skills/add-block/SKILL.md`.
4. The owner talks in Egyptian Arabic. Reply in Arabic; keep code, prompts and docs in English.
5. Design bar: creative, motion-first, never template-looking. Use Framer Motion in React blocks.

## Hard rules
- Blocks are self-contained: `block.tsx` imports only `react` plus the `dependencies` declared in `block.json`.
- `block.tsx` `defaults` must exactly match the `block.json` option defaults. `npm run validate` enforces this.
- Use container queries (`@container`, `@md:`…) inside blocks, not viewport breakpoints.
- Never break static output. No SSR-only features: the site must deploy as plain files to cPanel, GitHub Pages, Vercel and Cloudflare.
- Internal links use `import.meta.env.BASE_URL`.

## Commands
`npm run dev` · `npm run validate` · `npm run build` · `npm run new:block -- <category>/<slug> <section|component>`
