// Tiny template engine shared by prompt.md and code/* templates.
//
//   {{=key}}                      insert value
//   {{#if key}} … {{else}} … {{/if}}
//   {{#unless key}} … {{/unless}}
//   {{#eq key "value"}} … {{else}} … {{/eq}}
//
// Delimiters were picked so they never collide with Vue/Angular/Handlebars-style
// `{{ expr }}` that may legitimately live inside code templates: only tags that
// start with `=`, `#`, `/` or are exactly `else` are touched.

import type { OptionValue } from "./types";

export type Vars = Record<string, OptionValue | undefined>;

const TAG = /\{\{\s*(=\s*[\w.-]+|#(?:if|unless|eq)\s+[^}]+?|else|\/(?:if|unless|eq))\s*\}\}/g;
// A block tag alone on its line swallows that line break, so templates stay tidy.
const STANDALONE = /^[ \t]*(\{\{\s*(?:#(?:if|unless|eq)\s+[^}]+?|else|\/(?:if|unless|eq))\s*\}\})[ \t]*\r?\n/gm;

const truthy = (v: OptionValue | undefined) =>
  v !== undefined && v !== false && v !== "" && v !== 0 && v !== "false";

function evalCond(kind: string, rest: string, vars: Vars): boolean {
  if (kind === "eq") {
    const m = rest.match(/^([\w.-]+)\s+(?:"([^"]*)"|'([^']*)'|(\S+))$/);
    if (!m) throw new Error(`Template: bad {{#eq ${rest}}}`);
    const expected = m[2] ?? m[3] ?? m[4];
    return String(vars[m[1]]) === expected;
  }
  const v = vars[rest.trim()];
  return kind === "if" ? truthy(v) : !truthy(v);
}

export function render(src: string, vars: Vars, escape: (s: string) => string = (s) => s): string {
  src = src.replace(STANDALONE, "$1");
  const out: string[] = [];
  const stack: { kind: string; cond: boolean; inElse: boolean }[] = [];
  const active = () => stack.every((f) => (f.inElse ? !f.cond : f.cond));
  let last = 0;

  for (const m of src.matchAll(TAG)) {
    if (active()) out.push(src.slice(last, m.index));
    last = m.index! + m[0].length;
    const tag = m[1].trim();

    if (tag.startsWith("=")) {
      const key = tag.slice(1).trim();
      if (active()) out.push(vars[key] === undefined ? m[0] : escape(String(vars[key])));
    } else if (tag.startsWith("#")) {
      const [, kind, rest] = tag.match(/^#(\w+)\s+(.*)$/)!;
      stack.push({ kind, cond: evalCond(kind, rest, vars), inElse: false });
    } else if (tag === "else") {
      const top = stack.at(-1);
      if (!top) throw new Error("Template: {{else}} outside a block");
      top.inElse = true;
    } else {
      const kind = tag.slice(1);
      const top = stack.pop();
      if (!top || top.kind !== kind) throw new Error(`Template: unexpected {{/${kind}}}`);
    }
  }
  if (active()) out.push(src.slice(last));
  if (stack.length) throw new Error(`Template: unclosed {{#${stack.at(-1)!.kind}}}`);
  return out.join("");
}

const HTML_ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => HTML_ESC[c]);
/** Languages whose templates are markup — user text gets HTML-escaped there. */
export const MARKUP_LANGS = new Set(["html", "vue", "svelte", "astro", "php", "liquid"]);

/** Keys referenced by a template — used by the validator to catch typos. */
export function referencedKeys(src: string): string[] {
  const keys = new Set<string>();
  for (const m of src.matchAll(TAG)) {
    const tag = m[1].trim();
    if (tag.startsWith("=")) keys.add(tag.slice(1).trim());
    else if (tag.startsWith("#")) keys.add(tag.replace(/^#\w+\s+/, "").split(/\s+/)[0]);
  }
  return [...keys];
}
