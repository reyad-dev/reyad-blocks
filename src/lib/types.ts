// Shared types — safe to import from both Astro (server) and React islands (client).

export type OptionValue = string | number | boolean;
export type OptionValues = Record<string, OptionValue>;

/** Global brand tokens an option can be bound to (see Studio → Brand). */
export type BrandToken = "background" | "surface" | "text" | "primary" | "secondary" | "tertiary" | "radius";

interface OptionBase {
  label: string;
  /** Optional panel group in the playground, e.g. "Colors", "Content", "Motion". */
  group?: string;
  hint?: string;
  /** When the global brand is on, this option takes the brand token's value. */
  token?: BrandToken;
  /** Range options scaled by the global motion feel (calm / lively / wild). */
  motionRole?: "duration" | "intensity";
}

export type OptionDef =
  | (OptionBase & { type: "color"; default: string })
  | (OptionBase & { type: "text"; default: string })
  | (OptionBase & { type: "textarea"; default: string })
  | (OptionBase & { type: "range"; default: number; min: number; max: number; step?: number; unit?: string })
  | (OptionBase & { type: "select"; default: string; values: string[] })
  | (OptionBase & { type: "toggle"; default: boolean });

export interface BlockMeta {
  name: string;
  description: string;
  kind: "section" | "component";
  tags: string[];
  /** Motion techniques used — shown as chips and fed to search. */
  motion: string[];
  /** npm packages the React variant needs (beyond react). */
  dependencies: string[];
  status: "stable" | "beta";
  added: string;
  options: Record<string, OptionDef>;
  /** Translated defaults for text options, e.g. { ar: { headline: "…" } }. */
  i18n?: Partial<Record<"ar", Record<string, string>>>;
}

export interface CodeVariant {
  /** Filename stem, e.g. "react", "html", "vue". */
  id: string;
  label: string;
  /** Shiki language id. */
  lang: string;
  filename: string;
  /** "react-source" = block.tsx with options injected; "template" = code/* rendered with the template engine. */
  kind: "react-source" | "template";
  source: string;
}

export interface BlockData {
  /** "<category>/<slug>" — unique, also the URL path under /blocks/. */
  id: string;
  category: string;
  slug: string;
  /** Key used by the client-side component loader. */
  componentPath: string;
  meta: BlockMeta;
  prompt: string;
  variants: CodeVariant[];
}

export const defaultsOf = (meta: Pick<BlockMeta, "options">): OptionValues =>
  Object.fromEntries(Object.entries(meta.options).map(([k, d]) => [k, d.default]));
