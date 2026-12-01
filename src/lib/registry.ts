// Build-time registry: discovers every block under src/blocks/<category>/<slug>/,
// validates block.json and collects raw sources. Server-only (Astro pages).

import { z } from "astro/zod";
import type { BlockData, BlockMeta, CodeVariant } from "./types";
import { LABEL_BY_STEM, LANG_BY_EXT } from "./languages";
import { referencedKeys } from "./template";

const base = {
  label: z.string(),
  group: z.string().optional(),
  hint: z.string().optional(),
  token: z.enum(["background", "surface", "text", "primary", "secondary", "tertiary", "radius"]).optional(),
  motionRole: z.enum(["duration", "intensity"]).optional(),
};
const optionSchema = z.discriminatedUnion("type", [
  z.object({ ...base, type: z.literal("color"), default: z.string().regex(/^#[0-9a-fA-F]{6}$/) }),
  z.object({ ...base, type: z.literal("text"), default: z.string() }),
  z.object({ ...base, type: z.literal("textarea"), default: z.string() }),
  z.object({ ...base, type: z.literal("range"), default: z.number(), min: z.number(), max: z.number(), step: z.number().optional(), unit: z.string().optional() }),
  z.object({ ...base, type: z.literal("select"), default: z.string(), values: z.array(z.string()).min(2) }),
  z.object({ ...base, type: z.literal("toggle"), default: z.boolean() }),
]);
const metaSchema = z.object({
  name: z.string(),
  description: z.string(),
  kind: z.enum(["section", "component"]),
  tags: z.array(z.string()).default([]),
  motion: z.array(z.string()).default([]),
  dependencies: z.array(z.string()).default([]),
  status: z.enum(["stable", "beta"]).default("stable"),
  added: z.string(),
  options: z.record(z.string(), optionSchema),
  i18n: z.object({ ar: z.record(z.string(), z.string()).optional() }).optional(),
});

const metas = import.meta.glob<unknown>("/src/blocks/*/*/block.json", { eager: true, import: "default" });
const sources = import.meta.glob<string>("/src/blocks/*/*/block.tsx", { eager: true, query: "?raw", import: "default" });
const prompts = import.meta.glob<string>("/src/blocks/*/*/prompt.md", { eager: true, query: "?raw", import: "default" });
const templates = import.meta.glob<string>("/src/blocks/*/*/code/*", { eager: true, query: "?raw", import: "default" });

/** Category display order; unknown categories are appended alphabetically. */
export const CATEGORY_ORDER = ["hero", "logos", "features", "stats", "pricing", "testimonials", "faq", "cta", "footer", "buttons", "text", "cards", "cursor", "inputs", "forms", "navigation"];

function load(): BlockData[] {
  const blocks: BlockData[] = [];
  for (const [jsonPath, raw] of Object.entries(metas)) {
    const dir = jsonPath.replace(/\/block\.json$/, "");
    const [category, slug] = dir.split("/").slice(-2);
    const id = `${category}/${slug}`;

    const parsed = metaSchema.safeParse(raw);
    if (!parsed.success) throw new Error(`[blocks] ${id}/block.json invalid:\n${parsed.error.message}`);
    const meta = parsed.data as BlockMeta;

    for (const [k, def] of Object.entries(meta.options)) {
      if (def.token === "radius" && def.type !== "range") throw new Error(`[blocks] ${id}: "${k}" uses token radius but is not a range`);
      if (def.token && def.token !== "radius" && def.type !== "color") throw new Error(`[blocks] ${id}: "${k}" uses a color token but is not a color`);
      if (def.motionRole && def.type !== "range") throw new Error(`[blocks] ${id}: "${k}" has motionRole but is not a range`);
    }
    for (const k of Object.keys(meta.i18n?.ar ?? {})) {
      const t = meta.options[k]?.type;
      if (t !== "text" && t !== "textarea") throw new Error(`[blocks] ${id}: i18n.ar.${k} must translate a text option`);
    }

    const componentPath = `${dir}/block.tsx`;
    const reactSource = sources[componentPath];
    const prompt = prompts[`${dir}/prompt.md`];
    if (!reactSource) throw new Error(`[blocks] ${id} is missing block.tsx`);
    if (!prompt) throw new Error(`[blocks] ${id} is missing prompt.md`);

    const variants: CodeVariant[] = [
      { id: "react", label: meta.dependencies.includes("gsap") ? "React + GSAP" : LABEL_BY_STEM.react, lang: "tsx", filename: `${pascal(slug)}.tsx`, kind: "react-source", source: reactSource },
    ];
    for (const [p, source] of Object.entries(templates)) {
      if (!p.startsWith(`${dir}/code/`)) continue;
      const filename = p.split("/").pop()!;
      const [stem, ...rest] = filename.split(".");
      const ext = rest.at(-1) ?? "";
      variants.push({
        id: stem,
        label: LABEL_BY_STEM[stem] ?? stem,
        lang: LANG_BY_EXT[ext] ?? "text",
        filename: stem === "html" ? `${slug}.html` : filename,
        kind: "template",
        source,
      });
    }

    for (const [file, src] of [["prompt.md", prompt], ...variants.filter((v) => v.kind === "template").map((v) => [`code/${v.filename}`, v.source])]) {
      const unknown = referencedKeys(src).filter((k) => k !== "stack" && !(k in meta.options));
      if (unknown.length) throw new Error(`[blocks] ${id}/${file} references unknown option(s): ${unknown.join(", ")}`);
    }

    blocks.push({ id, category, slug, componentPath, meta, prompt, variants });
  }
  const rank = (c: string) => (CATEGORY_ORDER.includes(c) ? CATEGORY_ORDER.indexOf(c) : 99);
  return blocks.sort((a, b) => rank(a.category) - rank(b.category) || a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug));
}

const pascal = (s: string) => s.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());

export const blocks: BlockData[] = load();
{
  const seen = new Set<string>();
  for (const b of blocks) {
    if (seen.has(b.slug)) throw new Error(`[blocks] slug "${b.slug}" is used twice; slugs must be unique (shadcn registry URLs use them)`);
    seen.add(b.slug);
  }
}
export const categories = [...new Set(blocks.map((b) => b.category))];
export const getBlock = (id: string) => blocks.find((b) => b.id === id);
