import { useEffect, useMemo, useState } from "react";
import type { BlockData, OptionValues } from "@/lib/types";
import { escapeHtml, MARKUP_LANGS, render } from "@/lib/template";
import { exportReact } from "@/lib/react-export";
import { STACKS } from "@/lib/languages";
import type { Lang } from "@/lib/studio";
import CodeView from "./CodeView";
import { CopyButton, Segmented } from "./ui";

export type OutputMode = "prompt" | "code";

/** Remembered per viewer: last chosen target stack and code language. */
export function usePersisted(key: string, initial: string) {
  const [v, setV] = useState(initial);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) setV(saved);
    } catch {}
  }, [key]);
  const set = (next: string) => {
    setV(next);
    try {
      localStorage.setItem(key, next);
    } catch {}
  };
  return [v, set] as const;
}

export const RTL_PROMPT = `

## Language and direction
All copy above is Arabic. Set \`dir="rtl"\` and \`lang="ar"\` on the root element. Use logical properties (margin-inline, padding-inline, inset-inline, start/end) instead of left/right. Mirror directional icons and any motion that implies reading direction. Use an Arabic typeface such as "IBM Plex Sans Arabic" or "Cairo", with slightly looser line-height for Arabic text.
`;

export function renderPrompt(block: BlockData, values: OptionValues, stack: string, lang: Lang) {
  return render(block.prompt, { ...values, stack }) + (lang === "ar" ? RTL_PROMPT : "");
}

export function buildOutputs(block: BlockData, values: OptionValues, stack: string, variantId: string, lang: Lang = "en") {
  const variant = block.variants.find((v) => v.id === variantId) ?? block.variants[0];
  const safe = (fn: () => string) => {
    try {
      return fn();
    } catch (e) {
      return `/* Template error: ${String(e)} */`;
    }
  };
  const rtlNote = lang === "ar" ? (variant.lang === "html" ? `<!-- RTL: place inside <div dir="rtl" lang="ar"> -->\n` : `// RTL: render inside <div dir="rtl" lang="ar">\n`) : "";
  return {
    variant,
    prompt: safe(() => renderPrompt(block, values, stack, lang)),
    code: rtlNote + safe(() => (variant.kind === "react-source" ? exportReact(variant.source, values) : render(variant.source, values, MARKUP_LANGS.has(variant.lang) ? escapeHtml : undefined))),
  };
}

function InstallChip({ command, title }: { command: string; title: string }) {
  return (
    <span title={title} className="flex min-w-0 max-w-full items-center gap-2 rounded-full bg-paper-2 py-1 pl-4 pr-1 font-mono text-xs text-ink-soft">
      <span className="min-w-0 truncate">{command}</span>
      <CopyButton text={command} label="Copy" />
    </span>
  );
}

export default function OutputPanel({ block, values, mode, lang = "en" }: { block: BlockData; values: OptionValues; mode: OutputMode; lang?: Lang }) {
  const [stack, setStack] = usePersisted("bc:stack", STACKS[0]);
  const [variantId, setVariantId] = usePersisted("bc:variant", "react");
  const [registryUrl, setRegistryUrl] = useState("");
  const { variant, prompt, code } = useMemo(() => buildOutputs(block, values, stack, variantId, lang), [block, values, stack, variantId, lang]);

  useEffect(() => {
    setRegistryUrl(`${location.origin}${import.meta.env.BASE_URL.replace(/\/$/, "")}/r/${block.slug}.json`);
  }, [block.slug]);

  if (mode === "prompt") {
    return (
      <div className="space-y-3">
        <label className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          Build it with
          <select value={stack} onChange={(e) => setStack(e.target.value)} className="min-h-10 min-w-0 max-w-full rounded-full border border-line bg-white px-3 text-base text-ink sm:min-h-9 sm:text-sm">
            {STACKS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <CodeView code={prompt} lang="markdown" filename={`${block.slug}.prompt.md`} copyLabel="Copy prompt" />
      </div>
    );
  }

  const isReact = variant.kind === "react-source";
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {block.variants.length > 1 ? (
          <Segmented id={`variant-${block.id}`} value={variant.id} onChange={setVariantId} items={block.variants.map((v) => ({ value: v.id, label: v.label }))} />
        ) : (
          <span className="text-sm text-ink-soft">{variant.label}</span>
        )}
        {isReact && (
          <div className="flex min-w-0 flex-wrap gap-2">
            {block.meta.dependencies.length > 0 && <InstallChip command={`npm i ${block.meta.dependencies.join(" ")}`} title="Install dependencies" />}
            {registryUrl && <InstallChip command={`npx shadcn@latest add ${registryUrl}`} title="Install the default version with the shadcn CLI" />}
          </div>
        )}
      </div>
      <CodeView code={code} lang={variant.lang} filename={variant.filename} copyLabel="Copy code" />
    </div>
  );
}
