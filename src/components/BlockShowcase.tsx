import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Code2, Plus, SlidersHorizontal, Sparkles } from "lucide-react";
import type { BlockData } from "@/lib/types";
import { addToPage, useStudio } from "@/lib/studio";
import { baseValues } from "@/lib/resolve";
import Stage from "./Stage";
import OutputPanel, { type OutputMode } from "./OutputPanel";

/** One block on the gallery page: live preview, then the Prompt / Code drawers. */
export default function BlockShowcase({ block, href }: { block: BlockData; href: string }) {
  const studio = useStudio();
  const values = useMemo(() => baseValues(block.meta, studio), [block, studio.brand, studio.feel, studio.lang]);
  const [open, setOpen] = useState<OutputMode | null>(null);
  const [added, setAdded] = useState(false);
  const toggle = (m: OutputMode) => setOpen((cur) => (cur === m ? null : m));
  const add = () => {
    addToPage(block.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const tab = (m: OutputMode, icon: React.ReactNode, label: string) => (
    <button
      type="button"
      onClick={() => toggle(m)}
      aria-expanded={open === m}
      className={`relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-medium transition-colors min-[360px]:text-sm sm:gap-2 sm:px-4 ${open === m ? "text-white" : "text-ink hover:bg-paper-2"}`}
    >
      {open === m && <motion.span layoutId={`tab-${block.id}`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
      <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
        {icon}
        {label}
      </span>
    </button>
  );

  return (
    <article className="min-w-0">
      <div className="overflow-hidden rounded-[28px] bg-plate shadow-[0_30px_80px_-40px_rgb(22_27_46/0.55)] ring-1 ring-ink/10">
        <Stage lazy componentPath={block.componentPath} values={values} lang={studio.lang} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold tracking-tight">
            <a href={href} className="hover:text-cobalt">
              {block.meta.name}
            </a>
          </h3>
          <p className="mt-1 max-w-xl text-sm text-ink-soft">{block.meta.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1 rounded-full border border-line bg-white/60 p-1 max-[319px]:rounded-2xl">
          {tab("prompt", <Sparkles size={16} className="hidden min-[360px]:block" />, "Prompt")}
          {tab("code", <Code2 size={16} className="hidden min-[360px]:block" />, "Code")}
          <a href={href} className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-medium text-cobalt hover:bg-paper-2 min-[360px]:text-sm sm:gap-2 sm:px-4">
            <SlidersHorizontal size={16} className="hidden min-[360px]:block" />
            Customize
          </a>
          <button
            type="button"
            onClick={add}
            title="Add to page"
            aria-label={`Add ${block.meta.name} to page`}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-cobalt text-white transition-transform hover:scale-105 active:scale-95"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={added ? "y" : "n"} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}>
                {added ? <Check size={17} /> : <Plus size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5">
              <OutputPanel block={block} values={values} mode={open} lang={studio.lang} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
