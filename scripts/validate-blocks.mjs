#!/usr/bin/env node
// Validates every block beyond what the build already checks:
//   - required files exist
//   - block.tsx has the @options markers and its `defaults` match block.json (keys + values)
//   - templates only reference known options and have balanced tags
// Usage: npm run validate

import fs from "node:fs";
import path from "node:path";
import { render, referencedKeys } from "../src/lib/template.ts";

const ROOT = path.resolve(import.meta.dirname, "../src/blocks");
let errors = 0;
let count = 0;
const fail = (id, msg) => {
  errors++;
  console.error(`✗ ${id}: ${msg}`);
};

for (const category of fs.readdirSync(ROOT)) {
  const catDir = path.join(ROOT, category);
  if (!fs.statSync(catDir).isDirectory()) continue;
  for (const slug of fs.readdirSync(catDir)) {
    const dir = path.join(catDir, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const id = `${category}/${slug}`;
    count++;

    for (const f of ["block.json", "block.tsx", "prompt.md"]) {
      if (!fs.existsSync(path.join(dir, f))) fail(id, `missing ${f}`);
    }
    if (!fs.existsSync(path.join(dir, "block.json")) || !fs.existsSync(path.join(dir, "block.tsx"))) continue;

    let meta;
    try {
      meta = JSON.parse(fs.readFileSync(path.join(dir, "block.json"), "utf8"));
    } catch (e) {
      fail(id, `block.json is not valid JSON: ${e.message}`);
      continue;
    }
    const options = meta.options ?? {};
    const tsx = fs.readFileSync(path.join(dir, "block.tsx"), "utf8");

    const region = tsx.match(/\/\/ @options-start\r?\n\s*const defaults = (\{[\s\S]*?\});\s*\r?\n\s*\/\/ @options-end/);
    if (!region) {
      fail(id, "block.tsx needs `// @options-start` / `const defaults = {...};` / `// @options-end`");
    } else {
      // Evaluates the repo's own object literal (local dev tooling, never user input).
      const defaults = new Function(`return (${region[1]})`)();
      for (const k of Object.keys(options)) {
        if (!(k in defaults)) fail(id, `option "${k}" missing from block.tsx defaults`);
        else if (defaults[k] !== options[k].default) fail(id, `default mismatch for "${k}": tsx=${JSON.stringify(defaults[k])} json=${JSON.stringify(options[k].default)}`);
      }
      for (const k of Object.keys(defaults)) if (!(k in options)) fail(id, `block.tsx default "${k}" has no option in block.json`);
    }

    const imports = [...tsx.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
    const foreign = imports.filter((m) => m !== "react" && !(meta.dependencies ?? []).includes(m));
    if (foreign.length) fail(id, `block.tsx imports ${foreign.join(", ")}: blocks must be self-contained (react + declared dependencies only)`);

    const templates = [["prompt.md", path.join(dir, "prompt.md")]];
    const codeDir = path.join(dir, "code");
    if (fs.existsSync(codeDir)) for (const f of fs.readdirSync(codeDir)) templates.push([`code/${f}`, path.join(codeDir, f)]);
    const sample = { ...Object.fromEntries(Object.entries(options).map(([k, d]) => [k, d.default])), stack: "React" };
    for (const [name, file] of templates) {
      if (!fs.existsSync(file)) continue;
      const src = fs.readFileSync(file, "utf8");
      const unknown = referencedKeys(src).filter((k) => k !== "stack" && !(k in options));
      if (unknown.length) fail(id, `${name} references unknown option(s): ${unknown.join(", ")}`);
      try {
        render(src, sample);
      } catch (e) {
        fail(id, `${name}: ${e.message}`);
      }
    }
  }
}

if (errors) {
  console.error(`\n${errors} problem(s) across ${count} block(s).`);
  process.exit(1);
}
console.log(`✓ ${count} blocks valid.`);
