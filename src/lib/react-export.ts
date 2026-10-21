// Turns a block.tsx source into copy-ready code: the region between
// `// @options-start` and `// @options-end` is replaced by the user's current values,
// so the exported component is byte-for-byte the one rendering in the preview.

import type { OptionValues } from "./types";

const REGION = /[ \t]*\/\/ @options-start\r?\n[\s\S]*?\/\/ @options-end[ \t]*\r?\n?/;

const literal = (values: OptionValues) =>
  JSON.stringify(values, null, 2).replace(/^(\s+)"([A-Za-z_$][\w$]*)":/gm, "$1$2:");

export function exportReact(source: string, values: OptionValues): string {
  if (!REGION.test(source)) return source;
  return source.replace(REGION, `const defaults = ${literal(values)};\n`);
}
