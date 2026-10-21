#!/usr/bin/env node
// Scaffolds a new block folder with every required file.
// Usage: npm run new:block -- <category>/<slug> [section|component]
//   e.g. npm run new:block -- hero/split-video section

import fs from "node:fs";
import path from "node:path";

const [target, kind = "section"] = process.argv.slice(2);
if (!target || !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(target)) {
  console.error("Usage: npm run new:block -- <category>/<slug> [section|component]  (lowercase, dashes)");
  process.exit(1);
}
const [category, slug] = target.split("/");
const dir = path.resolve(import.meta.dirname, "../src/blocks", category, slug);
if (fs.existsSync(dir)) {
  console.error(`Already exists: src/blocks/${target}`);
  process.exit(1);
}
const name = slug.replace(/(^|-)(\w)/g, (_, s, c) => (s ? " " : "") + c.toUpperCase());
const pascal = slug.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
const today = new Date().toISOString().slice(0, 10);

const files = {
  "block.json": JSON.stringify(
    {
      name,
      description: "One sentence: what it looks like and what moves.",
      kind,
      tags: [category],
      motion: [],
      dependencies: ["framer-motion"],
      status: "beta",
      added: today,
      options: {
        title: { type: "text", label: "Title", group: "Content", default: name },
        background: { type: "color", label: "Background", group: "Colors", default: "#0B0D17", token: "background" },
        accent: { type: "color", label: "Accent", group: "Colors", default: "#6D5BFF", token: "primary" },
      },
      i18n: { ar: { title: name } },
    },
    null,
    2,
  ),
  "block.tsx": `import { motion, MotionConfig } from "framer-motion";

// @options-start
const defaults = {
  title: "${name}",
  background: "#0B0D17",
  accent: "#6D5BFF",
};
// @options-end

export default function ${pascal}(props: Partial<typeof defaults>) {
  const o = { ...defaults, ...props };
  return (
    <MotionConfig reducedMotion="user">
      <section className="@container grid min-h-[420px] place-items-center p-10" style={{ background: o.background }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold text-white"
        >
          {o.title}
        </motion.h2>
      </section>
    </MotionConfig>
  );
}
`,
  "prompt.md": `# Build: "${name}" ${kind}

You are a senior creative front-end engineer. Build this ${kind} exactly as specified.

## Target stack
{{=stack}}

## Concept
TODO

## Content (use verbatim)
- Title: "{{=title}}"

## Design tokens
- Background: {{=background}} · Accent: {{=accent}}

## Motion
TODO

## Accessibility
- Respect \`prefers-reduced-motion\`.

## Deliverable
One self-contained component with a config object holding every value above.
`,
};

fs.mkdirSync(path.join(dir, "code"), { recursive: true });
for (const [f, content] of Object.entries(files)) fs.writeFileSync(path.join(dir, f), content);
console.log(`Created src/blocks/${target}/ (block.json, block.tsx, prompt.md, code/)`);
console.log("Next: design it, keep defaults in sync with block.json, add code/* variants, run `npm run validate`.");
