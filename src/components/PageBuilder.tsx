import { useMemo, useState } from "react";
import { AnimatePresence, motion, Reorder, useDragControls } from "framer-motion";
import { ChevronDown, ChevronUp, Code2, Download, GripVertical, Pencil, Sparkles, Trash2 } from "lucide-react";
import type { BlockData, OptionValues } from "@/lib/types";
import { setStudio, useStudio, type Lang, type PageItem, type StudioState } from "@/lib/studio";
import { baseValues } from "@/lib/resolve";
import { exportReact } from "@/lib/react-export";
import { STACKS } from "@/lib/languages";
import { zip } from "@/lib/zip";
import Stage from "./Stage";
import CodeView from "./CodeView";
import { renderPrompt, usePersisted } from "./OutputPanel";
import { Segmented } from "./ui";

interface Resolved {
  item: PageItem;
  block: BlockData;
  values: OptionValues;
  component: string;
}

const pascal = (s: string) => s.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase());

function resolveAll(page: PageItem[], blocks: BlockData[], studio: StudioState): Resolved[] {
  const used = new Map<string, number>();
  return page.flatMap((item) => {
    const block = blocks.find((b) => b.id === item.id);
    if (!block) return [];
    const name = pascal(block.slug);
    const n = (used.get(name) ?? 0) + 1;
    used.set(name, n);
    return [{ item, block, values: { ...baseValues(block.meta, studio), ...item.overrides }, component: n > 1 ? `${name}${n}` : name }];
  });
}

function pagePrompt(list: Resolved[], stack: string, lang: Lang) {
  const intro = `# Build a landing page from ${list.length} sections

You are a senior creative front-end engineer. Build one page that stacks the sections below **in this exact order**, full width and edge to edge. Build each section as its own component, then compose them in a single page component. Every section spec is complete: follow its content, tokens and motion exactly, and do not add sections.

## Target stack
${stack}

## Page order
${list.map((r, i) => `${i + 1}. ${r.block.meta.name} (${r.block.category})`).join("\n")}
${lang === "ar" ? "\nThe whole page is Arabic and right-to-left (see each section's language notes).\n" : ""}`;
  const sections = list.map((r, i) => {
    const body = renderPrompt(r.block, r.values, stack, lang).replace(/^(#{1,5}) /gm, (_, h: string) => `${h}## `);
    return `\n---\n\n## Section ${i + 1}: ${r.block.meta.name}\n\n${body.trim()}\n`;
  });
  return intro + sections.join("");
}

function pageFiles(list: Resolved[], prompt: string, lang: Lang) {
  const deps = [...new Set(list.flatMap((r) => r.block.meta.dependencies))];
  const files = list.map((r) => ({
    path: `components/blocks/${r.component}.tsx`,
    content: exportReact(r.block.variants[0].source, r.values),
  }));
  const seen = new Set<string>();
  const imports = list
    .filter((r) => !seen.has(r.component) && seen.add(r.component))
    .map((r) => `import ${r.component} from "./components/blocks/${r.component}";`)
    .join("\n");
  const page = `${imports}

export default function Page() {
  return (
    <main${lang === "ar" ? ' dir="rtl" lang="ar"' : ""}>
${list.map((r) => `      <${r.component} />`).join("\n")}
    </main>
  );
}
`;
  const readme = `# Page exported from Reyad Blocks

## Files
- \`Page.tsx\`: composes the sections in order.
- \`components/blocks/*.tsx\`: one self-contained component per section, with its values in a \`defaults\` object at the top.
- \`PROMPT.md\`: the full brief, so an AI agent can rebuild the page in any stack.

## Requirements
- React 18+ and Tailwind CSS v4 (container queries are built in).
- \`npm i ${deps.join(" ")}\`
${lang === "ar" ? "- Load an Arabic font, for example IBM Plex Sans Arabic.\n" : ""}`;
  return [{ path: "Page.tsx", content: page }, ...files, { path: "PROMPT.md", content: prompt }, { path: "README.md", content: readme }];
}

export default function PageBuilder({ blocks, libraryHref, blockHref }: { blocks: BlockData[]; libraryHref: string; blockHref: string }) {
  const studio = useStudio();
  const list = useMemo(() => resolveAll(studio.page, blocks, studio), [studio, blocks]);
  const [stack, setStack] = usePersisted("bc:stack", STACKS[0]);
  const [mode, setMode] = useState<"prompt" | "code">("prompt");
  const prompt = useMemo(() => pagePrompt(list, stack, studio.lang), [list, stack, studio.lang]);
  const files = useMemo(() => pageFiles(list, prompt, studio.lang), [list, prompt, studio.lang]);

  const reorder = (items: PageItem[]) => setStudio((s) => ({ ...s, page: items }));
  const remove = (uid: string) => setStudio((s) => ({ ...s, page: s.page.filter((p) => p.uid !== uid) }));
  const move = (uid: string, by: -1 | 1) =>
    setStudio((s) => {
      const page = [...s.page];
      const i = page.findIndex((p) => p.uid === uid);
      const j = i + by;
      if (i < 0 || j < 0 || j >= page.length) return s;
      [page[i], page[j]] = [page[j], page[i]];
      return { ...s, page };
    });
  const clear = () => setStudio((s) => ({ ...s, page: [] }));
  const download = () => {
    const url = URL.createObjectURL(zip(files.map((f) => ({ path: `reyad-blocks-page/${f.path}`, content: f.content }))));
    Object.assign(document.createElement("a"), { href: url, download: "reyad-blocks-page.zip" }).click();
    URL.revokeObjectURL(url);
  };

  if (!list.length) {
    return (
      <div className="grid min-h-[50vh] place-items-center rounded-[28px] border border-dashed border-line p-5 text-center sm:p-10">
        <div className="max-w-md">
          <p className="font-display text-2xl font-semibold tracking-tight">Your page is empty</p>
          <p className="mt-3 text-ink-soft">Press + on any block in the library, or "Add to page" in a playground. Blocks you add show up here in order, ready to export.</p>
          <a href={libraryHref} className="mt-6 inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-white hover:bg-ink/85">
            Open the library
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="min-w-0 space-y-4 lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-3xl border border-line bg-white/70 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between px-2">
            <p className="text-sm font-medium">{list.length} sections</p>
            <button type="button" onClick={clear} className="text-xs text-ink-soft hover:text-red-600">
              Clear all
            </button>
          </div>
          <Reorder.Group axis="y" values={studio.page} onReorder={reorder} className="space-y-2">
            {list.map((r, i) => (
              <Row key={r.item.uid} r={r} index={i} last={i === list.length - 1} onMove={(by) => move(r.item.uid, by)} onRemove={() => remove(r.item.uid)} editHref={`${blockHref}${r.block.id}/#o=${encodeURIComponent(JSON.stringify(r.item.overrides))}`} />
            ))}
          </Reorder.Group>
        </div>
        <div className="grid gap-2">
          <button type="button" onClick={download} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cobalt text-sm font-medium text-white hover:bg-cobalt/90">
            <Download size={16} /> Download React page (.zip)
          </button>
          <p className="px-2 text-xs text-ink-soft">Includes Page.tsx, one component per section, PROMPT.md and a README.</p>
        </div>
      </aside>

      <div className="min-w-0 space-y-10">
        <div className="overflow-hidden rounded-[28px] bg-plate ring-1 ring-ink/10">
          <AnimatePresence initial={false}>
            {list.map((r) => (
              <motion.div key={r.item.uid} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <Stage lazy componentPath={r.block.componentPath} values={r.values} lang={studio.lang} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented
              id="page-mode"
              value={mode}
              onChange={setMode}
              items={[
                { value: "prompt", label: <><Sparkles size={15} /> Page prompt</> },
                { value: "code", label: <><Code2 size={15} /> Page.tsx</> },
              ]}
            />
            {mode === "prompt" && (
              <select value={stack} onChange={(e) => setStack(e.target.value)} className="min-h-10 min-w-0 max-w-full rounded-full border border-line bg-white px-3 text-base text-ink sm:min-h-9 sm:text-sm" aria-label="Target stack">
                {STACKS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}
          </div>
          {mode === "prompt" ? (
            <CodeView code={prompt} lang="markdown" filename="PROMPT.md" copyLabel="Copy page prompt" />
          ) : (
            <CodeView code={files[0].content} lang="tsx" filename="Page.tsx" copyLabel="Copy" />
          )}
        </section>
      </div>
    </div>
  );
}

function Row({ r, index, last, onMove, onRemove, editHref }: { r: Resolved; index: number; last: boolean; onMove: (by: -1 | 1) => void; onRemove: () => void; editHref: string }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={r.item}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.03, boxShadow: "0 20px 40px -20px rgb(22 27 46 / 0.5)" }}
      className="flex items-center gap-2 rounded-2xl border border-line bg-white p-2"
    >
      <button type="button" onPointerDown={(e) => controls.start(e)} className="grid size-8 shrink-0 cursor-grab touch-none place-items-center rounded-lg text-ink-soft hover:bg-paper-2 active:cursor-grabbing" aria-label={`Drag to reorder ${r.block.meta.name}`}>
        <GripVertical size={16} />
      </button>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">
          <span className="font-mono text-xs text-ink-soft">{index + 1}</span> {r.block.meta.name}
        </span>
        <span className="block truncate text-xs text-ink-soft">{r.block.category}</span>
      </span>
      <span className="flex flex-col">
        <button type="button" disabled={index === 0} onClick={() => onMove(-1)} className="grid h-4 w-6 place-items-center rounded text-ink-soft hover:text-ink disabled:opacity-25" aria-label={`Move ${r.block.meta.name} up`}>
          <ChevronUp size={14} />
        </button>
        <button type="button" disabled={last} onClick={() => onMove(1)} className="grid h-4 w-6 place-items-center rounded text-ink-soft hover:text-ink disabled:opacity-25" aria-label={`Move ${r.block.meta.name} down`}>
          <ChevronDown size={14} />
        </button>
      </span>
      <a href={editHref} className="grid size-8 place-items-center rounded-lg text-ink-soft hover:bg-paper-2 hover:text-ink" aria-label={`Edit ${r.block.meta.name}`}>
        <Pencil size={15} />
      </a>
      <button type="button" onClick={onRemove} className="grid size-8 place-items-center rounded-lg text-ink-soft hover:bg-red-50 hover:text-red-600" aria-label={`Remove ${r.block.meta.name}`}>
        <Trash2 size={15} />
      </button>
    </Reorder.Item>
  );
}
